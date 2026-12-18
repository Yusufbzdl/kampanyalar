import { notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Truck } from "lucide-react";
import { readDb } from "@/lib/db";
import { DealCard } from "@/components/DealCard";
import { PriceHistoryChart } from "@/components/PriceHistoryChart";

export default async function StorePage(props: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await props.params;
  const db = readDb();
  const store = db.stores.find((s) => s.slug === slug);

  if (!store) {
    notFound();
  }

  const storeDeals = db.deals.filter((d) => d.store_id === store.id && d.status === "active");
  const sampleHistory =
    storeDeals.find((d) => d.price_history.length >= 3)?.price_history ?? [
      { date: "Tem", price: 1500 },
      { date: "Ağu", price: 1420 },
      { date: "Eyl", price: 1380 },
      { date: "Eki", price: 1450 },
      { date: "Kas", price: 1290 },
      { date: "Ara", price: 1120 },
    ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Tüm Fırsatlara Dön
      </Link>

      {/* Mağaza Üst Kartı */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-black text-white shadow-sm"
            style={{ backgroundColor: store.accentColor }}
          >
            {store.logoText}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {store.name} İndirim Kuponları & Fırsatları
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {storeDeals.length} aktif kampanya • Affiliate Ağı: {store.affiliate_network} •
              Saatlik otomatik tarama aktif
            </p>
            {store.freeShippingCode && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                <Truck className="h-3.5 w-3.5" /> Kargo Bedava Kodu: {store.freeShippingCode}
              </span>
            )}
          </div>
        </div>

        <a
          href={store.base_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
        >
          Mağazaya Git <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900">
            Aktif {store.name} Kuponları ve İndirimleri
          </h2>
          {storeDeals.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Bu mağaza için şu an aktif fırsat bulunmuyor.
            </p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {storeDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} store={store} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Mağaza Geçmiş İndirim Trendi</h2>
          <PriceHistoryChart history={sampleHistory} />
        </div>
      </div>
    </div>
  );
}
