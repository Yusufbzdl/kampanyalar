import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { summarizeConditionsWithAI } from "@/lib/seed";
import type { Deal, DealType } from "@/lib/types";

export async function GET(req: NextRequest) {
  const db = readDb();
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.toLowerCase().trim() ?? "";
  const category = searchParams.get("category") ?? "";
  const store = searchParams.get("store") ?? "";
  const type = searchParams.get("type") ?? "";
  const status = searchParams.get("status") ?? "active";
  const includeArchived = searchParams.get("includeArchived") === "true";

  const filtered = db.deals.filter((deal) => {
    if (!includeArchived && status && deal.status !== status) return false;
    if (category && deal.category_id !== category) return false;
    if (store) {
      const st = db.stores.find((s) => s.id === deal.store_id);
      if (st?.slug !== store && deal.store_id !== store) return false;
    }
    if (type && deal.type !== type) return false;
    if (q) {
      const haystack = `${deal.title} ${deal.coupon_code ?? ""} ${deal.conditions_summary}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return NextResponse.json({
    deals: filtered,
    stores: db.stores,
    categories: db.categories,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = readDb();

  const title = String(body.title ?? "").trim();
  const storeId = String(body.store_id ?? "").trim();
  const categoryId = String(body.category_id ?? "teknoloji").trim();
  const dealType = (body.type ?? "coupon") as DealType;

  if (!title || !storeId) {
    return NextResponse.json({ error: "Başlık ve mağaza zorunludur." }, { status: 400 });
  }

  // Yapay Zeka Tekilleştirme (Deduplication) kontrolü
  const duplicate = db.deals.find(
    (d) =>
      d.store_id === storeId &&
      d.status === "active" &&
      (d.title.toLowerCase() === title.toLowerCase() ||
        (body.coupon_code && d.coupon_code?.toLowerCase() === String(body.coupon_code).toLowerCase()))
  );

  if (duplicate) {
    return NextResponse.json(
      { error: "Bu fırsat veya kupon kodu zaten sistemde aktif (AI Tekilleştirme)." },
      { status: 409 }
    );
  }

  const originalPrice = body.original_price ? Number(body.original_price) : null;
  const salePrice = body.sale_price ? Number(body.sale_price) : null;

  if (
    originalPrice !== null &&
    salePrice !== null &&
    (Number.isNaN(originalPrice) || Number.isNaN(salePrice) || salePrice >= originalPrice)
  ) {
    return NextResponse.json(
      { error: "İndirimli fiyat, eski fiyattan küçük olmalıdır." },
      { status: 400 }
    );
  }

  const targetStore = db.stores.find((s) => s.id === storeId);
  if (!targetStore) {
    return NextResponse.json({ error: "Geçersiz mağaza seçimi." }, { status: 400 });
  }

  const computedDiscount =
    String(body.discount_value ?? "").trim() ||
    (originalPrice && salePrice
      ? `%${Math.round(((originalPrice - salePrice) / originalPrice) * 100)} İndirim`
      : "Özel Fırsat");

  const newDeal: Deal = {
    id: `dl-${Date.now()}`,
    store_id: storeId,
    category_id: categoryId,
    title,
    type: dealType,
    coupon_code: body.coupon_code ? String(body.coupon_code).toUpperCase().trim() : null,
    discount_value: computedDiscount,
    original_price: originalPrice,
    sale_price: salePrice,
    conditions_summary: summarizeConditionsWithAI(String(body.conditions_raw ?? "")),
    affiliate_url: String(body.affiliate_url || targetStore.base_url),
    source_type: "user",
    success_score: 75,
    working_votes: 1,
    failed_votes: 0,
    expired_votes: 0,
    expires_at: body.expires_at || null,
    status: "pending",
    is_sponsored: false,
    is_error_fare: Boolean(body.is_error_fare),
    required_cards: Array.isArray(body.required_cards) ? body.required_cards : [],
    required_memberships: Array.isArray(body.required_memberships) ? body.required_memberships : [],
    product_sku: body.product_sku || null,
    price_history:
      originalPrice && salePrice
        ? [
            { date: "Eki", price: originalPrice },
            { date: "Kas", price: originalPrice },
            { date: "Ara", price: salePrice },
          ]
        : [],
    click_count: 0,
    created_at: new Date().toISOString(),
    comments: [],
  };

  db.deals.unshift(newDeal);
  writeDb(db);

  return NextResponse.json({ deal: newDeal }, { status: 201 });
}
