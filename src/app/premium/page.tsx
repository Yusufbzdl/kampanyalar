import Link from "next/link";
import {
  BellRing,
  Check,
  Crown,
  History,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Zap,
} from "lucide-react";
import { PremiumPlanSelector } from "@/components/PremiumPlanSelector";

const premiumFeatures = [
  {
    icon: BellRing,
    title: "Sınırsız fırsat alarmı",
    description: "Takip etmek istediğin ürün ve kelimeler için alarm oluştur.",
  },
  {
    icon: TrendingDown,
    title: "Fiyat düşünce haberdar ol",
    description: "İlgilendiğin ürünlerdeki fiyat hareketlerini takip et.",
  },
  {
    icon: History,
    title: "Daha uzun fiyat geçmişi",
    description: "Alışveriş kararını geçmiş fiyatları inceleyerek ver.",
  },
  {
    icon: ShieldCheck,
    title: "Reklamsız akış",
    description: "Fırsatları sponsorlu içerik kalabalığı olmadan keşfet.",
  },
];

const faq = [
  {
    question: "Premium üyeliği şu an satın alabilir miyim?",
    answer:
      "Henüz değil. Fiyatları ve planları şimdiden görebilirsin; güvenli ödeme ve üyelik altyapısı hazır olduğunda satın alma açılacak.",
  },
  {
    question: "Ömür boyu plan ne anlama geliyor?",
    answer:
      "Tek seferlik ödeme ile FırsatRadarı Premium özelliklerine üyelik süresi sınırı olmadan erişim sunan plandır.",
  },
  {
    question: "Ücretsiz kullanım devam edecek mi?",
    answer:
      "Evet. Ücretsiz plandaki fırsat akışı ve temel özellikler kullanılmaya devam edecek.",
  },
];

export default function PremiumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-200">
            <Crown className="h-4 w-4" /> FırsatRadarı Premium
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
            İyi fırsatları kaçırma.
            <span className="block text-amber-300">Daha akıllı takip et.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Sana uyan fırsatları takip et, fiyat değişimlerinden haberdar ol ve
            alışveriş kararını geçmiş fiyatlara bakarak ver.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-slate-200 sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
              <Zap className="h-4 w-4 text-amber-300" /> Kişisel fırsat alarmları
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
              <TrendingDown className="h-4 w-4 text-emerald-300" /> Fiyat takibi
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
              <ShieldCheck className="h-4 w-4 text-sky-300" /> Reklamsız deneyim
            </span>
          </div>
        </div>
      </section>

      <section className="mt-10 sm:mt-14" aria-labelledby="plans-heading">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            Sana uygun planı seç
          </span>
          <h2 id="plans-heading" className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            Net fiyat, sürpriz yok
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Ücretsiz kullanmaya devam et veya Premium özellikleri için bir plan
            belirle.
          </p>
        </div>

        <div className="mt-7 grid items-stretch gap-4 md:grid-cols-3">
          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">Ücretsiz</h3>
              <p className="mt-1 text-sm text-slate-500">Fırsatları keşfetmeye başla</p>
              <p className="mt-6 text-4xl font-black tracking-tight text-slate-900">
                ₺0
                <span className="ml-1 text-sm font-medium text-slate-500">/ her zaman</span>
              </p>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">
              {[
                "Doğrulanmış fırsatlara erişim",
                "3 anahtar kelime alarmı",
                "6 aya kadar fiyat geçmişi",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/"
              className="mt-7 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-800 transition hover:bg-slate-50"
            >
              Ücretsiz devam et
            </Link>
          </article>

          <article className="relative flex flex-col rounded-3xl border-2 border-amber-400 bg-white p-6 shadow-lg shadow-amber-900/10 md:-translate-y-2">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold text-amber-950">
              EN ÇOK TERCİH EDİLEN
            </span>
            <div>
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                <Crown className="h-5 w-5 text-amber-500" /> Premium Yıllık
              </h3>
              <p className="mt-1 text-sm text-slate-500">Yıl boyunca tüm Premium avantajları</p>
              <p className="mt-6 text-4xl font-black tracking-tight text-slate-900">
                ₺499
                <span className="ml-1 text-sm font-medium text-slate-500">/ yıl</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-700">
                Aylık yaklaşık ₺41,58
              </p>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">
              {[
                "Ücretsiz plandaki her şey",
                "Sınırsız anahtar kelime alarmı",
                "Fiyat düşüşü bildirimleri",
                "Genişletilmiş fiyat geçmişi",
                "Reklamsız fırsat akışı",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <PremiumPlanSelector plan="Yıllık Premium" prominent />
            </div>
          </article>

          <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                <Sparkles className="h-5 w-5 text-violet-600" /> Premium Ömür Boyu
              </h3>
              <p className="mt-1 text-sm text-slate-500">Bir kez öde, süresiz kullan</p>
              <p className="mt-6 text-4xl font-black tracking-tight text-slate-900">
                ₺1.499
                <span className="ml-1 text-sm font-medium text-slate-500">/ tek sefer</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-violet-700">
                Yenileme ücreti yok
              </p>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700">
              {[
                "Yıllık plandaki tüm özellikler",
                "Tek seferlik ödeme",
                "Üyelik süresi sınırı olmadan erişim",
                "Yenileme veya tekrar ödeme yok",
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <PremiumPlanSelector plan="Ömür boyu Premium" />
            </div>
          </article>
        </div>

        <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-center text-xs leading-5 text-sky-900 sm:text-sm">
          Bu fiyatlar planlanan başlangıç fiyatlarıdır. Ödeme altyapısı henüz
          aktif değil; plan seçimi satın alma veya üyelik başlatmaz.
        </p>
      </section>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            <Sparkles className="h-4 w-4" /> Premium ile daha fazlası
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900">
            Alışveriş takibini kolaylaştır
          </h2>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {premiumFeatures.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl bg-slate-50 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-center text-2xl font-black text-slate-900">
          Merak edilenler
        </h2>
        <div className="mt-6 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5">
          {faq.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                {item.question}
                <span className="text-lg text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 pr-7 text-sm leading-6 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
