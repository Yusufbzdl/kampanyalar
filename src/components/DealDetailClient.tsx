"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import type { Deal, Store } from "@/lib/types";
import { CATEGORY_STYLE } from "@/lib/categoryMeta";
import { PriceHistoryChart } from "./PriceHistoryChart";

interface Props {
  initialDeal: Deal;
  store?: Store;
}

export function DealDetailClient({ initialDeal, store }: Props) {
  const [deal, setDeal] = useState<Deal>(initialDeal);
  const [copied, setCopied] = useState(false);
  const [voting, setVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [voteNotice, setVoteNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(`firsatradari_vote_${deal.id}`)) {
        setHasVoted(true);
      }
    } catch {
      // sessizce geç
    }
  }, [deal.id]);
  const [authorName, setAuthorName] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const catMeta = CATEGORY_STYLE[deal.category_id] ?? {
    label: deal.category_id,
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  };

  async function handleCopyAndGo() {
    if (deal.coupon_code && typeof navigator !== "undefined") {
      try {
        await navigator.clipboard.writeText(deal.coupon_code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // devam
      }
    }
    const res = await fetch(`/api/deals/${deal.id}/click`, { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      setDeal((prev) => ({ ...prev, click_count: data.click_count }));
    }
    window.open(deal.affiliate_url, "_blank", "noopener,noreferrer");
  }

  async function handleVote(vote: "working" | "not_working" | "expired") {
    if (hasVoted) {
      setVoteNotice("Bu fırsat için zaten oy kullandınız.");
      return;
    }
    setVoting(true);
    setVoteNotice(null);
    try {
      const res = await fetch(`/api/deals/${deal.id}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vote }),
      });
      if (res.ok) {
        const data = await res.json();
        setDeal(data.deal);
        setHasVoted(true);
        try {
          localStorage.setItem(`firsatradari_vote_${deal.id}`, vote);
        } catch {
          // sessizce geç
        }
        setVoteNotice(
          data.archived
            ? "Başarı skoru %30'un altına düştüğü için bu kupon otomatik arşive alındı."
            : "Oyunuz kaydedildi ve Başarı Skoru güncellendi."
        );
      }
    } finally {
      setVoting(false);
    }
  }

  async function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!commentBody.trim()) return;
    setSubmittingComment(true);
    try {
      const res = await fetch(`/api/deals/${deal.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: authorName.trim() || "Topluluk Üyesi",
          body: commentBody.trim(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setDeal((prev) => ({
          ...prev,
          comments: [data.comment, ...prev.comments],
        }));
        setCommentBody("");
      }
    } finally {
      setSubmittingComment(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Fırsatlara Dön
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        {/* Sol Ana Detay */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {store && (
                  <Link
                    href={`/magaza/${store.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
                  >
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded text-[9px] font-black text-white"
                      style={{ backgroundColor: store.accentColor }}
                    >
                      {store.logoText}
                    </span>
                    {store.name}
                  </Link>
                )}
                <span
                  className={`inline-flex items-center rounded-xl border px-3 py-1.5 text-xs font-bold ${catMeta.badgeClass}`}
                >
                  {catMeta.label}
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  deal.status === "archived"
                    ? "bg-red-100 text-red-700"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {deal.status === "archived" ? (
                  <>
                    <ShieldAlert className="h-3.5 w-3.5" /> Arşivlendi (Skor &lt;%30)
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" /> Aktif & Doğrulanmış
                  </>
                )}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">{deal.title}</h1>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <strong className="block text-xs uppercase tracking-wider text-slate-500">
                Yapay Zeka Koşul Özeti
              </strong>
              <p className="mt-1 font-medium text-slate-900">{deal.conditions_summary}</p>
            </div>

            {deal.sale_price !== null && (
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl font-black text-emerald-700">
                  {deal.sale_price.toLocaleString("tr-TR")} TL
                </span>
                {deal.original_price && (
                  <span className="text-base text-slate-400 line-through">
                    {deal.original_price.toLocaleString("tr-TR")} TL
                  </span>
                )}
                <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                  {deal.discount_value}
                </span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyAndGo}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
              >
                {deal.coupon_code ? (
                  copied ? (
                    <>
                      <Check className="h-4 w-4" /> Kod Kopyalandı: {deal.coupon_code}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> {deal.coupon_code} — Tek Tıkla Kopyala & Git
                    </>
                  )
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" /> Mağazadaki Fırsata Git
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Fiyat Geçmişi Grafiği */}
          <PriceHistoryChart
            history={deal.price_history}
            fakeDiscountWarning={deal.fake_discount_warning}
          />

          {/* Yorumlar */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <MessageSquare className="h-5 w-5 text-emerald-600" />
              Topluluk Yorumları ({deal.comments.length})
            </h2>

            <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Kullanıcı adınız (isteğe bağlı)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={commentBody}
                  onChange={(e) => setCommentBody(e.target.value)}
                  placeholder="Kupon hangi ürünlerde çalıştı? Deneyiminizi paylaşın..."
                  className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submittingComment}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                {submittingComment ? "Gönderiliyor..." : "Yorumu Yayınla (+10 Puan)"}
              </button>
            </form>

            <div className="mt-5 space-y-3">
              {deal.comments.length === 0 ? (
                <p className="text-xs text-slate-500">Henüz yorum yapılmamış. İlk yorumu siz yazın!</p>
              ) : (
                deal.comments.map((c) => (
                  <div key={c.id} className="rounded-xl bg-slate-50 p-3.5 text-sm">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <strong className="text-slate-900">@{c.author_name}</strong>
                      <span>{new Date(c.created_at).toLocaleDateString("tr-TR")}</span>
                    </div>
                    <p className="mt-1 text-slate-700">{c.body}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sağ Güven & Oylama Paneli */}
        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Güven & Oylama Sistemi</h2>
            <p className="mt-1 text-xs text-slate-500">
              Kullanıcı geri bildirimleri ve periyodik bot kontrolleriyle Başarı Skoru hesaplanır.
            </p>

            <div className="mt-4">
              <div className="flex items-end justify-between">
                <span className="text-xs font-semibold text-slate-500">Başarı Skoru</span>
                <span
                  className={`text-3xl font-black ${
                    deal.success_score >= 70
                      ? "text-emerald-600"
                      : deal.success_score >= 30
                      ? "text-amber-600"
                      : "text-red-600"
                  }`}
                >
                  %{deal.success_score}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all ${
                    deal.success_score >= 70
                      ? "bg-emerald-500"
                      : deal.success_score >= 30
                      ? "bg-amber-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${deal.success_score}%` }}
                />
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <button
                type="button"
                disabled={voting}
                onClick={() => handleVote("working")}
                className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" /> Çalıştı (+1)
                </span>
                <span>{deal.working_votes}</span>
              </button>

              <button
                type="button"
                disabled={voting}
                onClick={() => handleVote("not_working")}
                className="flex w-full items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800 transition hover:bg-rose-100 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ThumbsDown className="h-4 w-4" /> Çalışmadı (-1)
                </span>
                <span>{deal.failed_votes}</span>
              </button>

              <button
                type="button"
                disabled={voting}
                onClick={() => handleVote("expired")}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" /> Süresi Doldu
                </span>
                <span>{deal.expired_votes}</span>
              </button>
            </div>

            {voteNotice && (
              <p className="mt-3 rounded-lg bg-slate-900 p-2.5 text-xs font-medium text-white">
                {voteNotice}
              </p>
            )}

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500 space-y-1">
              <div className="flex justify-between">
                <span>Toplam Tıklama:</span>
                <strong className="text-slate-900">{deal.click_count}</strong>
              </div>
              <div className="flex justify-between">
                <span>Veri Kaynağı:</span>
                <strong className="uppercase text-slate-900">{deal.source_type}</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
