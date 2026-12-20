"use client";

import { useState } from "react";

interface PremiumPlanSelectorProps {
  plan: string;
  prominent?: boolean;
}

export function PremiumPlanSelector({
  plan,
  prominent = false,
}: PremiumPlanSelectorProps) {
  const [selected, setSelected] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setSelected(true)}
        className={`w-full rounded-xl px-4 py-3 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
          prominent
            ? "bg-amber-400 text-amber-950 hover:bg-amber-300"
            : "border border-slate-200 bg-white text-slate-800 hover:border-amber-300 hover:bg-amber-50"
        }`}
      >
        Bu planı seç
      </button>
      {selected && (
        <p role="status" className="mt-3 text-xs leading-5 text-slate-600">
          {plan} planı seçildi. Ödeme altyapısı henüz aktif değil; satın alma
          veya üyelik başlatılmadı.
        </p>
      )}
    </>
  );
}
