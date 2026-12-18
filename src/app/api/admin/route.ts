import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = readDb();
  const pendingDeals = db.deals.filter(
    (d) => d.status === "pending" || (d.status === "active" && d.success_score < 60)
  );
  const brokenLinks = db.deals.filter((d) => d.is_broken_link && d.status !== "archived" && d.status !== "rejected");
  const topDeals = [...db.deals].sort((a, b) => b.click_count - a.click_count).slice(0, 5);

  const storeRevenue = db.stores.map((store) => {
    const storeDeals = db.deals.filter((d) => d.store_id === store.id);
    const totalClicks = storeDeals.reduce((sum, d) => sum + d.click_count, 0);
    const avgBasket = 1150;
    const conversionRate = 0.045;
    const estimatedRevenue = Math.round(totalClicks * conversionRate * avgBasket * (store.commission_rate / 100));
    return {
      store,
      totalClicks,
      dealCount: storeDeals.length,
      estimatedRevenue,
    };
  });

  return NextResponse.json({
    botRuns: db.botRuns,
    pendingDeals,
    brokenLinks,
    topDeals,
    storeRevenue,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = readDb();

  if (body.action === "moderate") {
    const deal = db.deals.find((d) => d.id === body.dealId);
    if (!deal) return NextResponse.json({ error: "Fırsat bulunamadı." }, { status: 404 });
    deal.status = body.decision === "approve" ? "active" : "rejected";
    if (body.decision === "approve" && deal.success_score < 65) {
      deal.success_score = 78;
    }
    writeDb(db);
    return NextResponse.json({ deal });
  }

  if (body.action === "trigger_bot") {
    const bot = db.botRuns.find((b) => b.id === body.botId);
    if (!bot) return NextResponse.json({ error: "Bot bulunamadı." }, { status: 404 });
    bot.status = "healthy";
    bot.error_message = null;
    bot.items_fetched += Math.floor(Math.random() * 18) + 5;
    bot.last_run_at = new Date().toISOString();
    writeDb(db);
    return NextResponse.json({ bot });
  }

  if (body.action === "fix_broken_link") {
    const deal = db.deals.find((d) => d.id === body.dealId);
    if (!deal) return NextResponse.json({ error: "Fırsat bulunamadı." }, { status: 404 });
    if (body.mode === "archive") {
      deal.status = "archived";
      deal.is_broken_link = false;
    } else {
      const store = db.stores.find((s) => s.id === deal.store_id);
      deal.affiliate_url = String(body.newUrl || store?.base_url || deal.affiliate_url);
      deal.is_broken_link = false;
    }
    writeDb(db);
    return NextResponse.json({ deal });
  }

  return NextResponse.json({ error: "Bilinmeyen aksiyon." }, { status: 400 });
}
