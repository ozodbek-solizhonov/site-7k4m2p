# Sedap — Restaurant Admin Dashboard arxitekturasi

## 1. Maqsad va chegaralar

- **Kim uchun va qanday muammoni hal qiladi?** IT-dars loyihasi sifatida restoran administratori va menejeri uchun buyurtmalar, menyu va asosiy statistikani bitta boshqaruv panelida (Sedap dizayni asosida) qulay kuzatish va boshqarish imkonini beradi.
- **Birinchi versiyada foydalanuvchi quyidagi 4 ta asosiy amalni bajara oladi:**
  1. Tizimga kirish (Admin / Manager rollari bilan).
  2. Dashboard sahifasida kunlik/haftalik buyurtmalar, daromad va mijozlar statistikasi hamda grafiklarni ko‘rish.
  3. Buyurtmalar (Orders) ro‘yxatini ko‘rish, tafsilotlarini ochish va buyurtma holatini o‘zgartirish (`new` -> `preparing` -> `delivered` / `cancelled`).
  4. Menyu (Menu) bo‘limida taomlarni ko‘rish, yangi taom qo‘shish, tahrirlash va o‘chirish.
- **Hozircha qilinmaydi:** Real onlayn to‘lovlar, kassa (POS) integratsiyasi, kuryerlar uchun mobil ilova, SMS/email xabarnomalar.
- **Mavjud imkoniyatlar:** Loyiha noldan boshlanmoqda (`ARCHITECTURE.md` yaratildi). **Rejadagilar:** Frontend (React + Vite), Backend (Express + SQLite) va asosiy sahifalar.

## 2. Texnologiyalar va ishga tushirish

| Qism | Tanlov va versiya | Nega tanlandi | Sozlama fayli |
| --- | --- | --- | --- |
| Interfeys | React 18 + Vite + TypeScript + Tailwind CSS | Tez ishlaydi, Sedap zamonaviy dizaynini yig‘ish oson | `frontend/package.json`, `frontend/vite.config.ts` |
| Server | Node.js + Express + TypeScript | JavaScript/TypeScript ekotizimida sodda va tushunarli API | `backend/package.json`, `backend/tsconfig.json` |
| Ma’lumotlar bazasi | SQLite (`better-sqlite3`) | Alohida server o‘rnatmasdan bitta faylda ishlaydi | `backend/src/db.ts` |

- **O‘rnatish va ishga tushirish:**
  - Backend: `cd backend && npm install && npm run dev` (port `4000`)
  - Frontend: `cd frontend && npm install && npm run dev` (port `5173`)
- **Muhit o‘zgaruvchilari:**
  - `PORT` (backend, default `4000`)
  - `JWT_SECRET` (backend, sessiya/token imzolash uchun)
  - `VITE_API_URL` (frontend, default `http://localhost:4000/api`)

## 3. Modullar va bog‘lanishlar

| Papka | Vazifasi | Chegarasi |
| --- | --- | --- |
| `frontend/src/pages/` | Sahifalarni yig‘adi (`Login`, `Dashboard`, `Orders`, `Menu`, `Customers`, `Analytics`, `Reviews`) | `features/` va `shared/` modullarini chaqiradi |
| `frontend/src/features/` | Biznes modullari (`auth`, `dashboard`, `orders`, `menu`) | `shared/` API mijozidan foydalanadi, boshqa `features/` ga to‘g‘ridan-to‘g‘ri kirmaydi |
| `frontend/src/shared/` | Umumiy UI komponentlar, layout (Sidebar/Header) va API mijozi | `pages/` va `features/` modullarini import qilmaydi |
| `backend/src/routes/` | HTTP endpointlar (`auth`, `dashboard`, `orders`, `menu`) | Kirish ma’lumotlarini tekshiradi va `services/` ni chaqiradi |
| `backend/src/services/` | Biznes qoidalari va ma’lumotlar bazasi bilan ishlash | Faqat `db.ts` va yordamchi funksiyalarga murojaat qiladi |
| `backend/src/middleware/` | Autentifikatsiya va rollarni tekshirish (`requireAuth`, `requireRole`) | Route’lardan oldin ishlaydi |

## 4. Ma’lumotlar va biznes qoidalari

- **User:** `id`, `name`, `email` (unique), `passwordHash`, `role` (`admin` | `manager`), `createdAt`.
- **MenuItem:** `id`, `name` (majburiy), `category` (majburiy), `price` (> 0, majburiy), `imageUrl`, `isAvailable` (boolean), `createdAt`.
- **Order:** `id`, `customerName` (majburiy), `totalAmount` (>= 0), `status` (`new` | `preparing` | `delivered` | `cancelled`), `itemsJson`, `createdAt`.
- **Rollar:**
  - `admin`: barcha sahifalarni ko‘radi, menyuni tahrirlaydi/o‘chiradi, buyurtma holatini o‘zgartiradi.
  - `manager`: dashboard, buyurtmalar va menyuni ko‘radi, buyurtma holatini o‘zgartiradi (taom o‘chirish faqat `admin` ga ruxsat etiladi).
- **Qoidalar:**
  - Taom narxi `0` dan katta bo‘lishi shart (serverda tekshiriladi, aks holda `422`).
  - Buyurtma holati faqat ruxsat etilgan ro‘yxatdan bo‘lishi shart (`new`, `preparing`, `delivered`, `cancelled`).
  - Parol ochiq holda saqlanmaydi.

## 5. Asosiy jarayon va API

- **Kirish:** `POST /api/auth/login` (`email`, `password`). Server tekshiradi, to‘g‘ri bo‘lsa `200` va token + user qaytaradi. Noto‘g‘ri bo‘lsa `401`.
- **Dashboard:** `GET /api/dashboard/stats`. Jami buyurtmalar, umumiy daromad, faol taomlar soni va grafik uchun kunlik ma’lumotlarni qaytaradi (`200`).
- **Buyurtmalar:**
  - `GET /api/orders` — barcha buyurtmalar ro‘yxati.
  - `PATCH /api/orders/:id/status` — `{ status }`. Tekshiradi, yangilaydi, `200` qaytaradi; noto‘g‘ri status bo‘lsa `422`.
- **Menyu:**
  - `GET /api/menu` — taomlar ro‘yxati.
  - `POST /api/menu` — yangi taom qo‘shish (`201`).
  - `PUT /api/menu/:id` — taomni tahrirlash (`200`).
  - `DELETE /api/menu/:id` — faqat `admin` uchun (`200`, ruxsat bo‘lmasa `403`).

## 6. AI bilan ishlash tartibi

1. Vazifaga tegishli kod, test va sozlamalarni o‘qi. Hujjat bilan kod farq qilsa, farqni ko‘rsat.
2. Qaysi fayllar nima uchun o‘zgarishini qisqa yoz. Mavjud yechimlarni qayta ishlat.
3. Faqat vazifaga tegishli joylarni o‘zgartir. Ochiq savol API yoki saqlangan ma’lumotga ta’sir qilsa, qarorni aniqlashtir.
4. Tegishli tekshiruvlarni bajar. Yakunda o‘zgarishlar, natijalar va tekshirilmagan joylarni ayt.
5. Modul chegarasi, API yoki muhim qoida o‘zgarsa, shu hujjatni ham yangila.

## 7. Ishni qabul qilish mezonlari

- **Tekshiruv:**
  - Backend build/typecheck: `cd backend && npm run build`
  - Frontend build/typecheck: `cd frontend && npm run build`
- **Muvaffaqiyatli holat:** Yangi taom qo‘shilgach, sahifa qayta yuklanganda ham menyuda ko‘rinadi. Buyurtma holati o‘zgartirilganda jadvalda va bazada saqlanadi.
- **Xato holati:** Taom narxi `0` yoki manfiy bo‘lsa, server `422` qaytaradi va bazaga yozilmaydi.
- **Ruxsatlar:** `manager` roli taomni o‘chirishga urinsa, server `403` qaytaradi.

## 8. Qarorlar va ochiq savollar

- **Tasdiqlangan:** 2026-12-22 — Loyiha IT-dars uchun React + Vite + TypeScript + Tailwind CSS (frontend) va Node.js + Express + SQLite (backend) stekida quriladi.
- **Ochiq:** Hozircha yo‘q.
