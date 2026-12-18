"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Cpu,
  CreditCard,
  Flame,
  Gamepad2,
  Globe,
  Landmark,
  LayoutGrid,
  Plane,
  RefreshCw,
  Search,
  Shirt,
  ShoppingBasket,
  SlidersHorizontal,
  Sofa,
  Sparkles,
  Store as StoreIcon,
  Utensils,
} from "lucide-react";
import type { Category, Deal, Store } from "@/lib/types";
import { BANK_CARDS, MEMBERSHIPS } from "@/lib/seed";
import { CATEGORY_STYLE } from "@/lib/categoryMeta";
import { DealCard } from "./DealCard";

interface Props {
  initialDeals: Deal[];
  stores: Store[];
  categories: Category[];
}

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  teknoloji: Cpu,
  giyim: Shirt,
  "ev-esya": Sofa,
  yemek: Utensils,
  market: ShoppingBasket,
  seyahat: Plane,
  oyun: Gamepad2,
  finans: Landmark,
};

export function HomeFeed({ initialDeals, stores, categories }: Props) {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "score" | "clicks" | "newest">("featured");
  const [showPersonalFilter, setShowPersonalFilter] = useState(false);
  const [myCards, setMyCards] = useState<string[]>([]);
  const [myMemberships, setMyMemberships] = useState<string[]>([]);
  const [onlyMyEligible, setOnlyMyEligible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("firsatradari_personal_filter");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.cards)) setMyCards(parsed.cards);
        if (Array.isArray(parsed.memberships)) setMyMemberships(parsed.memberships);
        if (typeof parsed.onlyMyEligible === "boolean") setOnlyMyEligible(parsed.onlyMyEligible);
      }
    } catch {
      // localStorage erişilemiyorsa devam et
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "firsatradari_personal_filter",
        JSON.stringify({ cards: myCards, memberships: myMemberships, onlyMyEligible })
      );
    } catch {
      // sessizce geç
    }
  }, [myCards, myMemberships, onlyMyEligible]);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  function toggleItem(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  }

  async function handleLiveSync() {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch("/api/sync", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        if (Array.isArray(data.addedDeals) && data.addedDeals.length > 0) {
          setDeals((prev) => {
            const existingIds = new Set(prev.map((d) => d.id));
            const uniqueNew = (data.addedDeals as Deal[]).filter((d) => !existingIds.has(d.id));
            return [...uniqueNew, ...prev];
          });
          setSyncMessage(
            `${data.addedCount} yeni fırsat internetten çekildi ve kategorize edildi (${
              data.mode === "live_internet" ? "Canlı İnternet API/RSS" : "Kürasyonlu Canlı Akış"
            }).`
          );
        } else {
          setSyncMessage("Tüm canlı kaynaklar kontrol edildi — yeni fırsatlar zaten güncel.");
        }
      }
    } catch {
      setSyncMessage("Canlı senkronizasyon sırasında bağlantı hatası oluştu.");
    } finally {
      setSyncing(false);
    }
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of deals) {
      if (d.status !== "active") continue;
      counts[d.category_id] = (counts[d.category_id] ?? 0) + 1;
    }
    return counts;
  }, [deals]);

  const filteredDeals = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = deals.filter((deal) => {
      if (deal.status !== "active") return false;
      if (selectedCategory !== "all" && deal.category_id !== selectedCategory) return false;
      if (selectedType !== "all" && deal.type !== selectedType) return false;

      if (q) {
        const st = stores.find((s) => s.id === deal.store_id);
        const cat = categories.find((c) => c.id === deal.category_id);
        const hay = `${deal.title} ${deal.coupon_code ?? ""} ${deal.conditions_summary} ${st?.name ?? ""} ${cat?.name ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (onlyMyEligible) {
        const cardOk =
          deal.required_cards.length === 0 ||
          deal.required_cards.some((c) => myCards.includes(c));
        const memOk =
          deal.required_memberships.length === 0 ||
          deal.required_memberships.some((m) => myMemberships.includes(m));
        if (!cardOk || !memOk) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "featured") {
        if (a.is_sponsored !== b.is_sponsored) return a.is_sponsored ? -1 : 1;
        return b.success_score - a.success_score;
      }
      if (sortBy === "score") return b.success_score - a.success_score;
      if (sortBy === "clicks") return b.click_count - a.click_count;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [
    deals,
    stores,
    categories,
    query,
    selectedCategory,
    selectedType,
    sortBy,
    onlyMyEligible,
    myCards,
    myMemberships,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Hero & Arama + Canlı İnternet Senkronizasyonu */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-6 text-white shadow-xl sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" /> 4 Katmanlı Hibrit Veri & AI Doğrulama Motoru
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Çalışan Kuponlar, Gerçek Fiyat Düşüşleri ve Canlı Fırsatlar
            </h1>
            <p className="mt-2.5 text-sm text-slate-300 sm:text-base">
              Affiliate ağları, akıllı botlar ve canlı internet kaynaklarından çekilen; kategorize
              edilmiş ve doğrudan mağaza linkli en avantajlı kampanyalar.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLiveSync}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-md transition hover:bg-emerald-400 disabled:opacity-60 cursor-pointer"
          >
            {syncing ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Globe className="h-4 w-4" />
            )}
            {syncing ? "İnternetten Çekiliyor..." : "İnternetten Canlı Fırsat Çek"}
          </button>
        </div>

        {syncMessage && (
          <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200">
            {syncMessage}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mağaza, kategori, ürün veya kupon kodu ara (örn. Teknoloji, Trendyol, SEPETTE300)..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowPersonalFilter((v) => !v)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition cursor-pointer ${
              showPersonalFilter || onlyMyEligible
                ? "bg-emerald-500 text-slate-950"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Bana Özel Kart & Üyelik Filtresi
          </button>
        </div>

        {/* Bana Özel Banka & Üyelik Paneli */}
        {showPersonalFilter && (
          <div className="mt-4 rounded-2xl border border-white/15 bg-slate-950/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-emerald-300">
                Sahip olduğunuz kredi kartlarını ve üyelikleri seçin — sadece yararlanabileceğiniz fırsatları listeleyelim:
              </p>
              <label className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyMyEligible}
                  onChange={(e) => setOnlyMyEligible(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-500"
                />
                Sadece Bana Uygunları Göster
              </label>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <span className="block text-[11px] font-semibold uppercase text-slate-400">
                  Kredi Kartlarım
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {BANK_CARDS.map((card) => {
                    const active = myCards.includes(card);
                    return (
                      <button
                        key={card}
                        type="button"
                        onClick={() => toggleItem(myCards, setMyCards, card)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                          active
                            ? "bg-indigo-500 text-white"
                            : "bg-white/10 text-slate-300 hover:bg-white/20"
                        }`}
                      >
                        {card}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase text-slate-400">
                  Üyeliklerim
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {MEMBERSHIPS.map((mem) => {
                    const active = myMemberships.includes(mem);
                    return (
                      <button
                        key={mem}
                        type="button"
                        onClick={() => toggleItem(myMemberships, setMyMemberships, mem)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                          active
                            ? "bg-purple-500 text-white"
                            : "bg-white/10 text-slate-300 hover:bg-white/20"
                        }`}
                      >
                        {mem}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Mağaza Dizini Şeridi */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <StoreIcon className="h-4 w-4 text-emerald-600" /> Popüler Mağaza Sayfaları
          </h2>
        </div>
        <div className="mt-3 flex gap-2.5 overflow-x-auto pb-2">
          {stores.map((st) => (
            <Link
              key={st.id}
              href={`/magaza/${st.slug}`}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-xs transition hover:border-emerald-400 hover:shadow-sm"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-extrabold text-white"
                style={{ backgroundColor: st.accentColor }}
              >
                {st.logoText}
              </span>
              {st.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Kategoriler Bölümü */}
      <section id="kategoriler" className="mt-7 scroll-mt-20">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-slate-800">
            <LayoutGrid className="h-4 w-4 text-emerald-600" /> Kategoriler
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Giysi, yemek, ev eşyası ve daha fazlası
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition cursor-pointer ${
              selectedCategory === "all"
                ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <LayoutGrid className="h-5 w-5" />
            <span className="text-xs font-bold leading-tight">Tümü</span>
            <span className="text-[10px] opacity-75">
              {deals.filter((d) => d.status === "active").length} fırsat
            </span>
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            const style = CATEGORY_STYLE[cat.id];
            const count = categoryCounts[cat.id] ?? 0;
            const Icon = CATEGORY_ICONS[cat.id] ?? LayoutGrid;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition cursor-pointer ${
                  active
                    ? `${style?.activeClass ?? "bg-emerald-600 text-white"} border-transparent`
                    : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-bold leading-tight">{cat.name}</span>
                <span className="text-[10px] opacity-75">{count} fırsat</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Akış Türü & Sıralama Barı */}
      <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Flame className="h-4 w-4 text-orange-500" /> Akış Türü:
          </span>
          {[
            { id: "all", label: "Tümü" },
            { id: "coupon", label: "Kupon Kodları" },
            { id: "price_drop", label: "Sıcak Fiyat Düşüşleri" },
            { id: "campaign", label: "Banka & Kampanyalar" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedType(t.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                selectedType === t.id
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="featured">Öne Çıkanlar & Puanlı</option>
            <option value="newest">En Yeni Eklenenler</option>
            <option value="score">En Yüksek Güven Skoru</option>
            <option value="clicks">En Çok Tıklananlar</option>
          </select>
        </div>
      </section>

      {/* Fırsat Kartları Grid */}
      <section className="mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-500">
            <strong className="text-slate-900">{filteredDeals.length}</strong> aktif fırsat gösteriliyor
          </p>
          {(selectedCategory !== "all" || selectedType !== "all" || query !== "" || onlyMyEligible) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setSelectedType("all");
                setOnlyMyEligible(false);
              }}
              className="rounded-lg bg-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300 cursor-pointer"
            >
              Filtreleri Temizle ✕
            </button>
          )}
        </div>
        {filteredDeals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              Seçili filtrelere uygun aktif fırsat bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setSelectedType("all");
                setOnlyMyEligible(false);
              }}
              className="mt-3 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDeals.map((deal) => (
              <DealCard
                key={deal.id}
                deal={deal}
                store={stores.find((s) => s.id === deal.store_id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
