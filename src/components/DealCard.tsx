"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Flame,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import type { Deal, Store } from "@/lib/types";
import { CATEGORY_STYLE } from "@/lib/categoryMeta";

const SOURCE_LABELS: Record<Deal["source_type"], string> = {
  api: "Resmi API",
  scraper: "Canlı Bot",
  email: "Bülten AI",
  user: "Topluluk",
};

interface Props {
  deal: Deal;
  store?: Store;
}

export function DealCard({ deal, store }: Props) {
  const [copied, setCopied] = useState(false);
  const [clicks, setClicks] = useState(deal.click_count);
  const catMeta = CATEGORY_STYLE[deal.category_id] ?? {
    label: deal.category_id,
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  };

  let linkDomain = "";
  try {
    linkDomain = new URL(deal.affiliate_url).hostname.replace(/^www\./, "");
  } catch {
    linkDomain = "";
  }

  async function handleCopyAndGo() {
    if (deal.coupon_code && typeof navigator !== "undefined") {
      try {
        await navigator.clipboard.writeText(deal.coupon_code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Pano erişimi engellendiyse devam et
      }
    }

    try {
      const res = await fetch(`/api/deals/${deal.id}/click`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setClicks(data.click_count);
      }
    } catch {
      // Sessizce geç
    }

    window.open(deal.affiliate_url, "_blank", "noopener,noreferrer");
  }

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        deal.is_sponsored
          ? "border-amber-300 ring-1 ring-amber-200/80"
          : deal.is_error_fare
          ? "border-rose-300 ring-1 ring-rose-200/80"
          : "border-slate-200/90"
      }`}
    >
      <div>
        {/* Üst Satır: Mağaza + Kategori + İndirim Rozeti */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {store && (
              <Link
                href={`/magaza/${store.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800 transition hover:bg-slate-200"
              >
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded text-[9px] font-extrabold text-white"
                  style={{ backgroundColor: store.accentColor }}
                >
                  {store.logoText.slice(0, 2)}
                </span>
                {store.name}
              </Link>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-bold ${catMeta.badgeClass}`}
            >
              <Layers className="h-3 w-3" />
              {catMeta.label}
            </span>
          </div>

          <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-extrabold text-white shadow-xs">
            {deal.discount_value}
          </span>
        </div>

        {/* İkincil Etiketler */}
        {(deal.is_sponsored || deal.is_error_fare || deal.source_type) && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {SOURCE_LABELS[deal.source_type]}
            </span>
            {deal.is_sponsored && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                <Sparkles className="h-3 w-3" /> Sponsorlu
              </span>
            )}
            {deal.is_error_fare && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                <Flame className="h-3 w-3" /> Fiyat Hatası
              </span>
            )}
          </div>
        )}

        {/* Başlık */}
        <Link href={`/firsat/${deal.id}`} className="mt-2.5 block">
          <h3 className="text-[15px] font-bold leading-snug text-slate-900 transition group-hover:text-emerald-700">
            {deal.title}
          </h3>
        </Link>

        {/* AI Koşul Özeti */}
        <p className="mt-2.5 rounded-xl border border-slate-100 bg-slate-50/90 px-3 py-2 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-800">AI Özeti:</strong> {deal.conditions_summary}
        </p>

        {deal.fake_discount_warning && (
          <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] font-medium text-red-700">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            Sahte indirim şüphesi tespit edildi
          </div>
        )}

        {/* Kart / Üyelik Etiketleri */}
        {(deal.required_cards.length > 0 || deal.required_memberships.length > 0) && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {deal.required_cards.map((c) => (
              <span
                key={c}
                className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700"
              >
                {c}
              </span>
            ))}
            {deal.required_memberships.map((m) => (
              <span
                key={m}
                className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700"
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Alt Alan: Fiyat + Güven Skoru + Doğrudan Link + Kopyala & Git */}
      <div className="mt-4 border-t border-slate-100 pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            {deal.sale_price !== null ? (
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-slate-900">
                  {deal.sale_price.toLocaleString("tr-TR")} TL
                </span>
                {deal.original_price && (
                  <span className="text-xs text-slate-400 line-through">
                    {deal.original_price.toLocaleString("tr-TR")} TL
                  </span>
                )}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                <Tag className="h-3.5 w-3.5 text-emerald-600" /> Doğrulanmış Kampanya
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>%{deal.success_score}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyAndGo}
            title={linkDomain ? `${linkDomain} adresine git` : "Fırsata git"}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700 cursor-pointer"
          >
            {deal.coupon_code ? (
              copied ? (
                <>
                  <Check className="h-4 w-4" /> Kopyalandı: {deal.coupon_code}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> {deal.coupon_code} — Kopyala & Git
                </>
              )
            ) : (
              <>
                <ExternalLink className="h-4 w-4" /> Fırsata Git {linkDomain ? `(${linkDomain})` : ""}
              </>
            )}
          </button>

          <Link
            href={`/firsat/${deal.id}`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Detay ({clicks})
          </Link>
        </div>
      </div>
    </article>
  );
}
