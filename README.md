<div align="center">

# 🎯 FırsatRadarı — Hibrit İndirim, Kupon ve Anlık Fiyat Takip Platformu

**E-ticaret indirimlerini, kupon kodlarını ve kampanyaları otomatik veri toplayıcılar ve topluluk doğrulamasıyla birleştiren Web, Mobil ve Tarayıcı Eklentisi ekosistemi.**

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-Scraper-3776AB?style=flat-square&logo=python&logoColor=white)
![Flutter](https://img.shields.io/badge/Flutter-Mobile-02569B?style=flat-square&logo=flutter&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

## ✨ Öne Çıkan Özellikler

- **🔥 Sıcak Fırsat Akışı & Mağaza Sayfaları (`/firsat/[id]`, `/magaza/[slug]`):** Kupon kodları, geçmiş fiyat karşılaştırmaları ve mağaza bazlı kampanya vitrinleri.
- **🤖 Python Veri Toplama Servisi (`services/scraper`):** Kampanya ve fiyat değişimlerini tarayıp `/api/sync` üzerinden platformla eşitleyen arka plan servisi.
- **🔔 Kişisel Fiyat & Kelime Alarmları (`/alarmlar`):** Belirlenen anahtar kelime veya hedef fiyat eşiğine ulaşıldığında anlık bildirim kuralları.
- **🧩 Tarayıcı Eklentisi & Topluluk Doğrulaması (`/eklenti`, `/topluluk`, `/paylas`):** Kullanıcıların fırsat paylaşabildiği, oylayabildiği ve alışveriş sırasında kupon yakalayan eklenti entegrasyonu.
- **💎 Premium Planlar & Yönetim Paneli (`/premium`, `/admin`):** Gelişmiş alarm/analiz kotaları ve içerik moderasyon ekranı.

---

## 🗂️ Proje Yapısı

```text
firsat-radari/
├── src/app/            # Next.js 16 (App Router + React 19 + Tailwind CSS 4) Web & API
├── services/scraper/   # Python tabanlı kampanya ve fiyat tarama servisi
├── mobile/             # Flutter mobil istemcisi
└── docker-compose.yml  # Konteyner ve servis orkestrasyonu
```

---

## 🚀 Kurulum ve Çalıştırma

### Web Platformu
```bash
npm install
npm run dev
```

### Python Scraper Servisi
```bash
cd services/scraper
pip install -r requirements.txt
```

### Flutter Mobil İstemci
```bash
cd mobile
flutter pub get
flutter run
```
