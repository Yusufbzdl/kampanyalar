"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, PlusCircle, Sparkles } from "lucide-react";
import type { Category, DealType, Store } from "@/lib/types";

interface Props {
  stores: Store[];
  categories: Category[];
}

export function ShareDealClient({ stores, categories }: Props) {
  const [title, setTitle] = useState("");
  const [storeId, setStoreId] = useState(stores[0]?.id ?? "");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "teknoloji");
  const [type, setType] = useState<DealType>("coupon");
  const [couponCode, setCouponCode] = useState("");
  const [discountValue, setDiscountValue] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [conditionsRaw, setConditionsRaw] = useState("");
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setCreatedId(null);

    try {
      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          store_id: storeId,
          category_id: categoryId,
          type,
          coupon_code: couponCode || null,
          discount_value: discountValue || "%20 İndirim",
          original_price: originalPrice || null,
          sale_price: salePrice || null,
          conditions_raw: conditionsRaw,
          affiliate_url: affiliateUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Fırsat eklenemedi.");
        return;
      }
      setCreatedId(data.deal.id);
      setTitle("");
      setCouponCode("");
      setDiscountValue("");
      setConditionsRaw("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <PlusCircle className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Topluluk Fırsat Paylaşım Modülü
          </h1>
          <p className="text-sm text-slate-500">
            Botların kaçırdığı yerel veya mağaza içi indirimleri paylaşın, doğrulandıkça +50 puan kazanın.
          </p>
        </div>
      </div>

      {createdId && (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>
              Fırsatınız AI tekilleştirme kontrolünden geçti ve <strong>Moderasyon Kuyruğuna</strong> eklendi!
            </span>
          </div>
          <Link href="/admin" className="font-bold underline shrink-0">
            Admin Onayına Git
          </Link>
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-600">Fırsat Başlığı *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Örn: Migros Sanal Market 500 TL'ye 100 TL İndirim Kodu"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Mağaza *</label>
            <select
              value={storeId}
              onChange={(e) => setStoreId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Kategori</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Fırsat Türü</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as DealType)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
              <option value="coupon">Kupon Kodu</option>
              <option value="price_drop">Fiyat Düşüşü</option>
              <option value="campaign">Banka / Kampanya</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Kupon Kodu (varsa)</label>
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Örn: MIGROS100"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm uppercase focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">İndirim Tutarı / Oranı</label>
            <input
              type="text"
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
              placeholder="Örn: 100 TL veya %25"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Eski Fiyat (TL)</label>
            <input
              type="number"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="Örn: 1500"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">İndirimli Fiyat (TL)</label>
            <input
              type="number"
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              placeholder="Örn: 1150"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Kullanım Şartları (Yapay Zeka tek satıra özetler)
          </label>
          <textarea
            rows={2}
            value={conditionsRaw}
            onChange={(e) => setConditionsRaw(e.target.value)}
            placeholder="Örn: Min. 500 TL alışverişte, sadece mobil uygulamada geçerli. Elektronik hariç."
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">Fırsat Bağlantısı (URL)</label>
          <input
            type="url"
            value={affiliateUrl}
            onChange={(e) => setAffiliateUrl(e.target.value)}
            placeholder="https://..."
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
        >
          <Sparkles className="h-4 w-4" />
          {submitting ? "AI Kontrolü Yapılıyor..." : "Fırsatı Gönder"}
        </button>
      </form>
    </div>
  );
}
