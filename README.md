# Web Programmimg Project

Full-stack web uygulamasi. Backend Node.js + Express + Sequelize (SQLite), frontend ise ayri bir klasorde yer alir.

## Ozellikler
- Kullanici, post, yorum, kategori, galeri, duyuru, community ve begeni modulleri
- Gercek zamanli metrikler ve ziyaretci sayaci
- Dosya yukleme ve statik servis (`/uploads`)
- JWT tabanli kimlik dogrulama

## Teknoloji
- Backend: Node.js, Express, Sequelize, SQLite
- Frontend: (frontend klasorunde)

## Proje Yapisi
```
backend/   # Express API, modeller, routerlar, migrationlar
frontend/  # UI uygulamasi
```

## Kurulum

### Backend
```bash
cd backend
npm install
```

`.env` dosyasi ornegi:
```env
JWT_SECRET=change_me
SERVER_SIDE_SECRET_SALT=change_me_long_random
ALLOWED_HOSTS=site1.example.com,site2.example.com
SITE_HOST_MAP=site1=site1.example.com,site2=site2.example.com
SITE_KEYS=site1,site2
TRUST_PROXY=1
```

Baslatma:
```bash
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Onemli Endpointler
- `GET /api/metrics` ve `GET /api/metrics/realtime`
- `POST /api/metrics/visit`
- `GET /api/metrics/:siteKey`

Detayli metrik kullanimi icin `backend/README-metrics.md` dosyasina bakin.

## Notlar
- Ziyaretci sayaci host bazli calisir, IP hashlenir ve gunluk tekil sayim yapar.
- `TRUST_PROXY` ayari reverse proxy ortamlarinda gercek IP icin gereklidir.
