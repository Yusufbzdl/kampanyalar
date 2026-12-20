"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Crown,
  Flame,
  LayoutDashboard,
  LayoutGrid,
  PlusCircle,
  Puzzle,
  Trophy,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Sıcak Fırsatlar", icon: Flame },
  { href: "/#kategoriler", label: "Kategoriler", icon: LayoutGrid },
  { href: "/alarmlar", label: "Alarmlarım", icon: Bell },
  { href: "/paylas", label: "Fırsat Paylaş", icon: PlusCircle },
  { href: "/topluluk", label: "Topluluk", icon: Trophy },
  { href: "/eklenti", label: "Tarayıcı Eklentisi", icon: Puzzle },
  { href: "/premium", label: "Premium", icon: Crown },
  { href: "/admin", label: "Yönetim", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Zap className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900">
              FırsatRadarı
            </span>
            <span className="block text-[11px] font-medium text-emerald-700">
              Hibrit Kupon & Fiyat Motoru
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/#kategoriler"
                ? false
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/paylas"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <PlusCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Fırsat Ekle</span>
          </Link>
        </div>
      </div>

      {/* Mobil yatay menü */}
      <nav
        aria-label="Mobil ana menü"
        className="mobile-nav-scroll flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                active
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
