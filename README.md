# Yazıhane

**Yazıhane**, kullanıcıların blog yazıları oluşturabildiği, içeriklerle etkileşime girebildiği ve birden fazla siteyi destekleyen, modern bir **full-stack blog platformudur**.  
Proje; ölçeklenebilir bir backend mimarisi, modüler bir frontend yapısı ve gerçek zamanlı metrik takibi üzerine inşa edilmiştir.

---
## Özellikler
- Kullanıcı, post, yorum, kategori, galeri, duyuru ve community modülleri
- Beğeni (like) sistemi
- Gerçek zamanlı metrikler ve ziyaretçi sayacı
- Host bazlı çoklu site desteği
- Dosya yükleme ve statik servis (`/uploads`)
- JWT tabanlı kimlik doğrulama ve yetkilendirme
  
---
## Kurulum
Backend
cd backend
npm install

Frontend
cd frontend
npm install

## Uygulamayı başlatmak için:

Backend
cd backend
npm start

Frontend
cd frontend
npm run dev

Önemli Endpoint’ler

## GET /api/metrics

## GET /api/metrics/realtime

## POST /api/metrics/visit

## GET /api/metrics/:siteKey

---

## Notlar

Ziyaretçi sayacı host bazlı çalışır.

IP adresleri hash’lenerek saklanır ve günlük tekil ziyaret mantığıyla sayım yapılır.

TRUST_PROXY ayarı, reverse proxy kullanılan ortamlarda gerçek istemci IP’sinin alınabilmesi için gereklidir.

## Amaç

Yazıhane, klasik blog sistemlerinden farklı olarak;
ölçülebilirlik, çoklu site desteği ve gerçek zamanlı veri takibi gibi özellikleri merkeze alarak, geliştirilebilir ve genişletilebilir bir blog altyapısı sunmayı hedefler.

## Teknoloji Yığını
- **Backend:** Node.js, Express, Sequelize, SQLite  
- **Frontend:** `frontend/` klasörü altında yer alan istemci uygulaması

---

## Proje Yapısı
```text
backend/    # Express API, modeller, router’lar, migration’lar
frontend/   # UI uygulaması
