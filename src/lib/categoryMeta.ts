export const CATEGORY_STYLE: Record<
  string,
  { label: string; badgeClass: string; activeClass: string }
> = {
  teknoloji: {
    label: "Teknoloji",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    activeClass: "bg-sky-600 text-white shadow-sm",
  },
  giyim: {
    label: "Giyim & Moda",
    badgeClass: "bg-pink-50 text-pink-700 border-pink-200",
    activeClass: "bg-pink-600 text-white shadow-sm",
  },
  "ev-esya": {
    label: "Ev, Eşya & Yaşam",
    badgeClass: "bg-teal-50 text-teal-700 border-teal-200",
    activeClass: "bg-teal-600 text-white shadow-sm",
  },
  yemek: {
    label: "Yemek",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    activeClass: "bg-orange-600 text-white shadow-sm",
  },
  market: {
    label: "Market & Süpermarket",
    badgeClass: "bg-lime-50 text-lime-700 border-lime-200",
    activeClass: "bg-lime-600 text-white shadow-sm",
  },
  seyahat: {
    label: "Seyahat & Bilet",
    badgeClass: "bg-cyan-50 text-cyan-700 border-cyan-200",
    activeClass: "bg-cyan-600 text-white shadow-sm",
  },
  oyun: {
    label: "Oyun & Epin",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    activeClass: "bg-violet-600 text-white shadow-sm",
  },
  finans: {
    label: "Finans & Banka",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    activeClass: "bg-indigo-600 text-white shadow-sm",
  },
};

export function autoCategorizeTitle(title: string): string {
  const t = title.toLowerCase();
  if (/(steam|oyun|playstation|ps5|xbox|epic|epin|valorant|rtx|gpu)/.test(t)) return "oyun";
  if (/(yemek|burger|pizza|restoran|kahve|yemeksepeti|getiryemek|kebap|döner)/.test(t)) return "yemek";
  if (/(market|migros|getirbüyük|şok|a101|deterjan|süpermarket|kahvaltı|gıda)/.test(t)) return "market";
  if (/(ev|eşya|mobilya|koltuk|yatak|nevresim|tencere|ütü|ikea|koçtaş|karaca|mutfak|dekor|masa|sandalye)/.test(t)) return "ev-esya";
  if (/(giyim|giysi|ayakkabı|tişört|mont|zara|mango|koton|lcw|lc waikiki|moda|nike|adidas|pantolon|kazak)/.test(t)) return "giyim";
  if (/(uçak|bilet|otel|tatil|pegasus|thy|seyahat|obilet)/.test(t)) return "seyahat";
  if (/(banka|puan|taksit|bonus|world|maximum|axess|kart|kredi)/.test(t)) return "finans";
  return "teknoloji";
}
