import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <h3 className="text-sm font-bold text-white">FırsatRadarı</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Affiliate ağları, akıllı web kazıyıcılar, bülten AI ayrıştırıcısı ve topluluk
            doğrulamasıyla çalışan yeni nesil kupon ve indirim platformu.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Popüler Mağazalar
          </h4>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            <li><Link href="/magaza/trendyol" className="hover:text-white">Trendyol Kuponları</Link></li>
            <li><Link href="/magaza/hepsiburada" className="hover:text-white">Hepsiburada Fırsatları</Link></li>
            <li><Link href="/magaza/amazon-tr" className="hover:text-white">Amazon Türkiye İndirimleri</Link></li>
            <li><Link href="/magaza/ikea-tr" className="hover:text-white">IKEA Türkiye & Ev Eşyası</Link></li>
            <li><Link href="/magaza/lc-waikiki" className="hover:text-white">LC Waikiki Giyim Kodları</Link></li>
            <li><Link href="/magaza/migros" className="hover:text-white">Migros Sanal Market</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Platform Özellikleri
          </h4>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            <li><Link href="/alarmlar" className="hover:text-white">Anahtar Kelime Alarmları</Link></li>
            <li><Link href="/eklenti" className="hover:text-white">Chrome / Edge Eklentisi</Link></li>
            <li><Link href="/topluluk" className="hover:text-white">Puan & Liderlik Tablosu</Link></li>
            <li><Link href="/premium" className="hover:text-white">Premium & Error Fare</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Operasyon & Şeffaflık
          </h4>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            <li><Link href="/admin" className="hover:text-white">Yönetim Paneli (Admin)</Link></li>
            <li className="text-slate-400">
              Başarı skoru %30 altına düşen kuponlar otomatik arşivlenir.
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 FırsatRadarı — Tüm hakları saklıdır. Affiliate bağlantılarından komisyon elde edilebilir.
      </div>
    </footer>
  );
}
