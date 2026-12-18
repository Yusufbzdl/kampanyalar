"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, BellRing, Plus, Trash2 } from "lucide-react";
import type { Category, Deal, Store, UserAlert } from "@/lib/types";

interface Props {
  initialAlerts: UserAlert[];
  deals: Deal[];
  stores: Store[];
  categories: Category[];
}

export function AlertsClient({ initialAlerts, deals, stores, categories }: Props) {
  const [alerts, setAlerts] = useState<UserAlert[]>(initialAlerts);
  const [keyword, setKeyword] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [storeId, setStoreId] = useState("");
  const [channel, setChannel] = useState<"push" | "telegram" | "email">("push");
  const [saving, setSaving] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!keyword.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyword: keyword.trim(),
          max_price: maxPrice ? Number(maxPrice) : null,
          category_id: categoryId || null,
          store_id: storeId || null,
          channel,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAlerts((prev) => [data.alert, ...prev]);
        setKeyword("");
        setMaxPrice("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/alerts?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <BellRing className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Anahtar Kelime & Ürün Alarmları
          </h1>
          <p className="text-sm text-slate-500">
            Belirlediğiniz ürün veya marka için indirim çekildiği anda Push, Telegram veya E-posta alın.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Alarm Kurma Formu */}
        <form
          onSubmit={handleCreate}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 space-y-4 h-fit"
        >
          <h2 className="text-base font-bold text-slate-900">Yeni Alarm Oluştur</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Ürün / Marka / Anahtar Kelime *
            </label>
            <input
              type="text"
              required
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Örn: Dyson V15, Airfryer, Sony"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Maksimum Fiyat (TL)
              </label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Örn: 12000"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Bildirim Kanalı
              </label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as typeof channel)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="push">Anlık Push</option>
                <option value="telegram">Telegram Bot</option>
                <option value="email">E-posta</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">Kategori</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Tümü</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">Mağaza</label>
              <select
                value={storeId}
                onChange={(e) => setStoreId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Tümü</option>
                {stores.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {saving ? "Kaydediliyor..." : "Alarmı Aktifleştir"}
          </button>
        </form>

        {/* Aktif Alarmlar & Eşleşen Fırsatlar */}
        <div className="space-y-4 lg:col-span-3">
          <h2 className="text-base font-bold text-slate-900">
            Aktif Alarmlarım ({alerts.length})
          </h2>

          {alerts.map((alert) => {
            const matched = deals.filter(
              (d) =>
                d.status === "active" &&
                d.title.toLowerCase().includes(alert.keyword.toLowerCase()) &&
                (!alert.max_price || !d.sale_price || d.sale_price <= alert.max_price)
            );
            return (
              <div
                key={alert.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-emerald-600" />
                      <h3 className="text-base font-bold text-slate-900">{alert.keyword}</h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                        {alert.channel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {alert.max_price
                        ? `Maks. Bütçe: ${alert.max_price.toLocaleString("tr-TR")} TL`
                        : "Fiyat sınırı yok"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(alert.id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    title="Alarmı Sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {matched.length > 0 && (
                  <div className="mt-3 rounded-xl bg-emerald-50 p-3">
                    <span className="block text-[11px] font-bold text-emerald-800">
                      Anlık Eşleşen Fırsat ({matched.length}):
                    </span>
                    {matched.map((m) => (
                      <Link
                        key={m.id}
                        href={`/firsat/${m.id}`}
                        className="mt-1 block text-xs font-semibold text-emerald-700 underline"
                      >
                        {m.title} ({m.sale_price ? `${m.sale_price.toLocaleString("tr-TR")} TL` : m.discount_value})
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
