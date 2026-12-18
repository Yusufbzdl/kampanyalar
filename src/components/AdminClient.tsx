"use client";

import { useState } from "react";
import {
  Activity,
  AlertOctagon,
  BarChart3,
  Bot,
  Check,
  Globe,
  Link2Off,
  RefreshCw,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import type { BotRun, Deal, Store } from "@/lib/types";

interface RevenueRow {
  store: Store;
  totalClicks: number;
  dealCount: number;
  estimatedRevenue: number;
}

interface Props {
  initialBots: BotRun[];
  initialPending: Deal[];
  brokenLinks: Deal[];
  topDeals: Deal[];
  storeRevenue: RevenueRow[];
}

export function AdminClient({
  initialBots,
  initialPending,
  brokenLinks,
  topDeals,
  storeRevenue,
}: Props) {
  const [bots, setBots] = useState<BotRun[]>(initialBots);
  const [pending, setPending] = useState<Deal[]>(initialPending);
  const [broken, setBroken] = useState<Deal[]>(brokenLinks);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [syncingLive, setSyncingLive] = useState(false);
  const [adminNotice, setAdminNotice] = useState<string | null>(null);

  async function handleModerate(dealId: string, decision: "approve" | "reject") {
    setBusyId(dealId);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "moderate", dealId, decision }),
      });
      if (res.ok) {
        setPending((prev) => prev.filter((d) => d.id !== dealId));
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleTriggerBot(botId: string) {
    setBusyId(botId);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "trigger_bot", botId }),
      });
      if (res.ok) {
        const data = await res.json();
        setBots((prev) => prev.map((b) => (b.id === botId ? data.bot : b)));
        setAdminNotice(`${data.bot.store_name} botu başarıyla yeniden çalıştırıldı.`);
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleRunLiveSync() {
    setSyncingLive(true);
    setAdminNotice(null);
    try {
      const res = await fetch("/api/sync", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setAdminNotice(
          `Canlı internet taraması tamamlandı: ${data.addedCount} yeni fırsat eklendi.`
        );
      }
    } finally {
      setSyncingLive(false);
    }
  }

  async function handleFixBrokenLink(dealId: string, mode: "repair" | "archive") {
    setBusyId(dealId);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "fix_broken_link", dealId, mode }),
      });
      if (res.ok) {
        setBroken((prev) => prev.filter((d) => d.id !== dealId));
        if (mode === "archive") {
          setPending((prev) => prev.filter((d) => d.id !== dealId));
        }
        setAdminNotice(
          mode === "archive"
            ? "Kırık linkli fırsat arşive alındı."
            : "Fırsat linki mağaza ana kampanya URL'si ile onarıldı."
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  const totalEstRevenue = storeRevenue.reduce((s, r) => s + r.estimatedRevenue, 0);
  const totalClicks = storeRevenue.reduce((s, r) => s + r.totalClicks, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Yönetim Paneli (Admin Dashboard)
          </h1>
          <p className="text-sm text-slate-500">
            Bot Kontrol Merkezi, Onay & Moderasyon kuyruğu ve Affiliate Gelir Analitiği.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRunLiveSync}
          disabled={syncingLive}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
        >
          <Globe className={`h-4 w-4 ${syncingLive ? "animate-spin" : ""}`} />
          {syncingLive ? "Canlı Tarama Çalışıyor..." : "Tüm Botları İnternetten Çalıştır"}
        </button>
      </div>

      {adminNotice && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          {adminNotice}
        </div>
      )}

      {/* Üst Özet Kartları */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-semibold text-slate-500">Aktif Veri Botları</span>
          <p className="mt-1 text-2xl font-black text-emerald-700">
            {bots.filter((b) => b.status === "healthy").length} / {bots.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-semibold text-slate-500">Onay Bekleyen Fırsat</span>
          <p className="mt-1 text-2xl font-black text-amber-600">{pending.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-semibold text-slate-500">Toplam Affiliate Tıklama</span>
          <p className="mt-1 text-2xl font-black text-slate-900">
            {totalClicks.toLocaleString("tr-TR")}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <span className="text-xs font-semibold text-slate-500">Tahmini Komisyon Geliri</span>
          <p className="mt-1 text-2xl font-black text-emerald-700">
            {totalEstRevenue.toLocaleString("tr-TR")} TL
          </p>
        </div>
      </div>

      {/* 1. Bot Kontrol Merkezi */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">Bot Kontrol Merkezi (Canlı Takip)</h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500">
                <th className="py-2.5 pr-4">Mağaza</th>
                <th className="py-2.5 pr-4">Katman</th>
                <th className="py-2.5 pr-4">Durum</th>
                <th className="py-2.5 pr-4">Çekilen Kupon</th>
                <th className="py-2.5 pr-4">Hata / Not</th>
                <th className="py-2.5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bots.map((b) => (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-bold text-slate-900">{b.store_name}</td>
                  <td className="py-3 pr-4 font-mono text-slate-600">{b.layer}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                        b.status === "healthy"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <Activity className="h-3 w-3" />
                      {b.status === "healthy" ? "Aktif" : "Engel / Hata"}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-bold text-slate-900">{b.items_fetched}</td>
                  <td className="py-3 pr-4 text-slate-500">{b.error_message ?? "Sorunsuz"}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      disabled={busyId === b.id}
                      onClick={() => handleTriggerBot(b.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 font-semibold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" /> Yeniden Çalıştır
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Onay ve Moderasyon + Kırık Link */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900">Onay ve Moderasyon Kuyruğu</h2>
          </div>
          <div className="mt-4 space-y-3">
            {pending.length === 0 ? (
              <p className="text-xs text-slate-500">Moderasyon bekleyen fırsat kalmadı.</p>
            ) : (
              pending.map((d) => (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3.5"
                >
                  <div>
                    <strong className="block text-xs text-slate-900">{d.title}</strong>
                    <span className="text-[11px] text-slate-500">
                      Kaynak: {d.source_type} • AI Güven Skoru: %{d.success_score}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => handleModerate(d.id, "approve")}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" /> Onayla
                    </button>
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => handleModerate(d.id, "reject")}
                      className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" /> Reddet
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Link2Off className="h-5 w-5 text-red-600" />
            <h2 className="text-lg font-bold text-slate-900">Kırık Link Tespiti</h2>
          </div>
          <div className="mt-4 space-y-3">
            {broken.length === 0 ? (
              <p className="text-xs text-slate-500">Kırık affiliate linki tespit edilmedi.</p>
            ) : (
              broken.map((d) => (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertOctagon className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                    <div>
                      <strong className="block">{d.title}</strong>
                      <span className="text-[11px]">URL: {d.affiliate_url} — HTTP 404 / Yönlendirme hatası</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => handleFixBrokenLink(d.id, "repair")}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 font-bold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <Wrench className="h-3 w-3" /> Linki Onar
                    </button>
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => handleFixBrokenLink(d.id, "archive")}
                      className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 font-bold text-white hover:bg-red-700 cursor-pointer"
                    >
                      Arşivle
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* 3. Affiliate & Gelir Analitiği */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Affiliate & Gelir Analitiği (Mağaza & En Çok Tıklanan Kuponlar)
          </h2>
        </div>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase text-slate-500">
              Mağaza Bazlı Tahmini Gelir
            </h3>
            {storeRevenue.map((r) => (
              <div
                key={r.store.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <strong className="text-slate-900">{r.store.name}</strong>
                  <span className="ml-2 text-slate-500">
                    (%{r.store.commission_rate} komisyon • {r.totalClicks} tık)
                  </span>
                </div>
                <strong className="text-emerald-700">
                  {r.estimatedRevenue.toLocaleString("tr-TR")} TL
                </strong>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase text-slate-500">
              En Çok Tıklanan Kuponlar
            </h3>
            {topDeals.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
              >
                <span className="truncate pr-3 font-semibold text-slate-800">{d.title}</span>
                <strong className="shrink-0 text-slate-900">{d.click_count} tık</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
