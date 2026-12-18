import { connection } from "next/server";
import { Award, Gift, Medal, Trophy } from "lucide-react";
import { readDb } from "@/lib/db";

export default async function CommunityPage() {
  await connection();
  const db = readDb();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <Trophy className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Topluluk, Puan ve Liderlik Tablosu
          </h1>
          <p className="text-sm text-slate-500">
            Doğrulanmış kupon paylaşan ve yorumlarıyla yardımcı olan üyeler rozet ve hediye çeki puanı kazanır.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Haftalık Liderlik Tablosu</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {db.leaderboard.map((u, idx) => (
              <div key={u.id} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black ${
                      idx === 0
                        ? "bg-amber-100 text-amber-700"
                        : idx === 1
                        ? "bg-slate-200 text-slate-700"
                        : "bg-orange-50 text-orange-700"
                    }`}
                  >
                    #{idx + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-sm text-slate-900">@{u.username}</strong>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <Award className="h-3 w-3" /> {u.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {u.verified_deals} doğrulanmış kupon • {u.helpful_comments} faydalı yorum
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-lg font-black text-emerald-700">
                    {u.points.toLocaleString("tr-TR")}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">Puan</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Gift className="h-5 w-5 text-emerald-600" /> Puan Ödül Kataloğu
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Biriktirdiğiniz topluluk puanlarını hediye çekine dönüştürün.
            </p>
            <div className="mt-4 space-y-3">
              {[
                { title: "100 TL Trendyol Hediye Çeki", pts: "2.000 Puan" },
                { title: "250 TL Amazon.com.tr Bakiyesi", pts: "4.500 Puan" },
                { title: "3 Aylık FırsatRadarı Premium", pts: "3.000 Puan" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                >
                  <span className="font-semibold text-slate-800">{item.title}</span>
                  <span className="rounded-lg bg-emerald-100 px-2 py-1 font-bold text-emerald-800">
                    {item.pts}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white">
            <Medal className="h-6 w-6 text-amber-400" />
            <h3 className="mt-2 text-sm font-bold">Nasıl Puan Kazanılır?</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              <li>• Doğrulanmış yeni fırsat paylaşımı: +50 Puan</li>
              <li>• Çalışan / Çalışmayan kupon oylaması: +5 Puan</li>
              <li>• Faydalı ürün deneyimi yorumu: +10 Puan</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
