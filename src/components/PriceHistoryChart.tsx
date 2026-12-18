"use client";

import { useState } from "react";
import { AlertTriangle, TrendingDown } from "lucide-react";
import type { PricePoint } from "@/lib/types";

interface Props {
  history: PricePoint[];
  fakeDiscountWarning?: string | null;
}

export function PriceHistoryChart({ history, fakeDiscountWarning }: Props) {
  const [range, setRange] = useState<"1A" | "3A" | "6A">("6A");

  if (!history || history.length < 2) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
        Bu kampanya için henüz yeterli fiyat geçmişi verisi birikmedi.
      </div>
    );
  }

  const sliceCount = range === "1A" ? 2 : range === "3A" ? 3 : 6;
  const points = history.slice(-sliceCount);
  const prices = points.map((p) => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const span = Math.max(maxPrice - minPrice, 1);

  const width = 520;
  const height = 160;
  const padX = 28;
  const padY = 20;

  const coords = points.map((pt, i) => {
    const x = padX + (i / Math.max(points.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - ((pt.price - minPrice) / span) * (height - padY * 2);
    return { ...pt, x, y };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const avgY = height - padY - ((avgPrice - minPrice) / span) * (height - padY * 2);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-emerald-600" />
          <h3 className="text-base font-bold text-slate-900">Fiyat Geçmişi Grafiği</h3>
        </div>
        <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
          {(["1A", "3A", "6A"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 transition ${
                range === r ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Son {r}
            </button>
          ))}
        </div>
      </div>

      {fakeDiscountWarning && (
        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <span>{fakeDiscountWarning}</span>
        </div>
      )}

      <div className="mt-4 overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[340px]">
          <line
            x1={padX}
            y1={avgY}
            x2={width - padX}
            y2={avgY}
            stroke="#94a3b8"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
          <polyline
            fill="none"
            stroke={fakeDiscountWarning ? "#ef4444" : "#059669"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyline}
          />
          {coords.map((c) => (
            <g key={c.date}>
              <circle
                cx={c.x}
                cy={c.y}
                r="4.5"
                fill="#ffffff"
                stroke={fakeDiscountWarning ? "#ef4444" : "#059669"}
                strokeWidth="2.5"
              />
              <text
                x={c.x}
                y={height - 3}
                textAnchor="middle"
                className="fill-slate-500 text-[10px]"
              >
                {c.date}
              </text>
              <text
                x={c.x}
                y={c.y - 10}
                textAnchor="middle"
                className="fill-slate-700 text-[10px] font-semibold"
              >
                {c.price.toLocaleString("tr-TR")}₺
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center text-xs">
        <div>
          <span className="block text-slate-500">En Düşük</span>
          <strong className="text-emerald-700">{minPrice.toLocaleString("tr-TR")} TL</strong>
        </div>
        <div>
          <span className="block text-slate-500">Dönem Ortalaması</span>
          <strong className="text-slate-900">{avgPrice.toLocaleString("tr-TR")} TL</strong>
        </div>
        <div>
          <span className="block text-slate-500">En Yüksek</span>
          <strong className="text-slate-700">{maxPrice.toLocaleString("tr-TR")} TL</strong>
        </div>
      </div>
    </div>
  );
}
