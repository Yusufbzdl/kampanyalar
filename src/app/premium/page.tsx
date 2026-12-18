import Link from "next/link";
import { Check, Crown, Flame, Landmark, ShieldCheck, Zap } from "lucide-react";
import { PremiumTrialButton } from "@/components/PremiumTrialButton";

export default function PremiumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950 p-8 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
          <Crown className="h-3.5 w-3.5" /> FırsatRadarı Premium & Gelir Ekosistemi
        </span>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Anlık Fiyat Hatalarını Herkesten 10 Dakika Önce Yakalayın
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Error fare (fiyat hatası) ve düşük stoklu fırsatlar herkese açılmadan önce Premium
          üyelere anlık Push ve Telegram ile iletilir.
        </p>
      </div>

      {/* Planlar */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Ücretsiz Standart</h2>
          <p className="mt-1 text-3xl font-black text-slate-900">
            0 TL <span className="text-sm font-normal text-slate-500">/ ay</span>
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> Tüm doğrulanmış kuponlara erişim
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> 3 adet anahtar kelime alarmı
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" /> 6 aylık fiyat geçmişi grafiği
            </li>
          </ul>
          <Link
            href="/"
            className="mt-6 block rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            Ücretsiz Devam Et
          </Link>
        </div>

        <div className="rounded-3xl border-2 border-amber-400 bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">FırsatRadarı Pro</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
              En Popüler
            </span>
          </div>
          <p className="mt-1 text-3xl font-black text-slate-900">
            79 TL <span className="text-sm font-normal text-slate-500">/ ay</span>
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-rose-500" /> Error fare & düşük stokta 5–10 dk erken erişim
            </li>
            <li className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" /> Sınırsız özel kelime & Telegram alarmı
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Tamamen reklamsız & sponsor etiketsiz akış
            </li>
          </ul>
          <PremiumTrialButton />
        </div>
      </div>

      {/* Banka / Fintech CPA Yönlendirmeleri */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Banka & Fintech Hoş Geldin Kampanyaları (CPA)
          </h2>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { bank: "Yapı Kredi World", offer: "Yeni Müşterilere 1.500 TL Worldpuan" },
            { bank: "Garanti BBVA Bonus", offer: "İlk Harcamaya 1.000 TL Bonus" },
            { bank: "İş Bankası Maximum", offer: "Pazarama'da Geçerli 750 TL MaxiPuan" },
          ].map((item) => (
            <div key={item.bank} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <strong className="block text-sm text-slate-900">{item.bank}</strong>
              <p className="mt-1 text-xs text-slate-600">{item.offer}</p>
              <span className="mt-3 inline-block text-xs font-bold text-indigo-600">
                Kampanyayı İncele →
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
