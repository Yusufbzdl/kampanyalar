"use client";

import { useState } from "react";
import { CheckCircle2, Globe, Puzzle, ShoppingCart, Sparkles } from "lucide-react";

const TEST_COUPONS = [
  { code: "YAZ2025", discount: 0, status: "Süresi Doldu" },
  { code: "HOSGELDIN100", discount: 100, status: "Geçerli (+100 TL)" },
  { code: "SEPETTE300", discount: 300, status: "En Yüksek İndirim (+300 TL)" },
];

export default function ExtensionPage() {
  const [testing, setTesting] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const baseTotal = 1850;
  const finalTotal = appliedCode === "SEPETTE300" ? baseTotal - 300 : baseTotal;

  function runSimulator() {
    setTesting(true);
    setAppliedCode(null);
    setStepIndex(0);

    setTimeout(() => setStepIndex(1), 500);
    setTimeout(() => setStepIndex(2), 1000);
    setTimeout(() => {
      setAppliedCode("SEPETTE300");
      setTesting(false);
    }, 1500);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Puzzle className="h-3.5 w-3.5" /> Chrome / Edge / Safari Eklentisi
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
            Sepet Sayfasında Tek Tıkla Tüm Kuponları Dene
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Kullanıcı bir e-ticaret sitesinin sepet/ödeme sayfasına geldiğinde otomatik açılır,
            veritabanındaki tüm doğrulanmış kuponları saniyeler içinde dener ve en yüksek indirimi
            sepete uygular.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white">
              <Globe className="h-4 w-4 text-emerald-400" />
              Manifest V3 Hazır (extension/ klasörü)
            </div>
          </div>
        </div>

        {/* Canlı Sepet Simülatörü */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-slate-700" />
              <strong className="text-sm text-slate-900">Örnek E-Ticaret Sepeti</strong>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              Canlı Simülatör
            </span>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Sepet Tutarı:</span>
              <span>{baseTotal.toLocaleString("tr-TR")} TL</span>
            </div>
            {appliedCode && (
              <div className="flex justify-between font-semibold text-emerald-700">
                <span>Uygulanan Kupon ({appliedCode}):</span>
                <span>-300 TL</span>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-black text-slate-900">
              <span>Ödenecek Tutar:</span>
              <span>{finalTotal.toLocaleString("tr-TR")} TL</span>
            </div>
          </div>

          <button
            type="button"
            disabled={testing}
            onClick={runSimulator}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            {testing ? "Kuponlar Deneniyor..." : "Eklentiyi Çalıştır: Kuponları Dene"}
          </button>

          {stepIndex >= 0 && (
            <div className="mt-4 space-y-2">
              {TEST_COUPONS.map((c, idx) => (
                <div
                  key={c.code}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                    idx <= stepIndex
                      ? c.discount === 300 && appliedCode
                        ? "bg-emerald-50 font-bold text-emerald-800 ring-1 ring-emerald-300"
                        : "bg-slate-50 text-slate-700"
                      : "opacity-30"
                  }`}
                >
                  <span className="font-mono font-bold">{c.code}</span>
                  <span className="flex items-center gap-1">
                    {idx <= stepIndex ? c.status : "Bekliyor..."}
                    {c.discount === 300 && appliedCode && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
