"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function PremiumTrialButton() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("firsatradari_premium_trial") === "1") {
        setActivated(true);
      }
    } catch {
      // sessizce geç
    }
  }, []);

  function handleActivate() {
    setActivated(true);
    try {
      localStorage.setItem("firsatradari_premium_trial", "1");
    } catch {
      // sessizce geç
    }
  }

  if (activated) {
    return (
      <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-3 text-sm font-bold text-emerald-800">
        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        7 Günlük Pro Deneme Aktif! Error Fare Bildirimleri Açık
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleActivate}
      className="mt-6 w-full rounded-xl bg-amber-500 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-amber-400 cursor-pointer"
    >
      7 Gün Ücretsiz Dene
    </button>
  );
}
