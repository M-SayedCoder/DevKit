# ⬡ DevKit — Fullstack

```
devkit/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── api.js        ← API client (بيكلم الـ backend)
│   └── main.js       ← الـ UI logic
│
└── backend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── server.js
        ├── db/
        │   ├── pool.js       ← PostgreSQL connection
        │   └── migrate.js    ← بيعمل الـ tables
        ├── middleware/
        │   └── auth.js       ← JWT verification
        └── routes/
            ├── auth.js       ← /api/auth/*
            ├── favorites.js  ← /api/favorites/*
            └── checklist.js  ← /api/checklist/*
```

---

## 🚀 تشغيل البروجيكت

### 1. اعمل الـ Database
```bash
psql -U postgres
CREATE DATABASE devkit;
\q
```

### 2. Setup الـ Backend
```bash
cd backend
npm install
cp .env.example .env
```

افتح `.env` وعدّل:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/devkit
JWT_SECRET=any_random_long_string_here
PORT=3001
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

### 3. شغّل الـ Migration
```bash
npm run migrate
```
هتشوف: `✅ All tables created successfully!`

### 4. شغّل الـ Server
```bash
npm run dev
```
هتشوف: `🚀 http://localhost:3001`

### 5. افتح الـ Frontend
افتح `frontend/index.html` بـ **Live Server** في VS Code
(مش double-click — لازم HTTP مش file://)

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Create account |
| POST | `/api/auth/login` | ❌ | Login → JWT |
| GET | `/api/auth/me` | ✅ | Current user |
| PUT | `/api/auth/profile` | ✅ | Update name |
| GET | `/api/favorites` | ✅ | Get saved strategies |
| POST | `/api/favorites/toggle/:id` | ✅ | Save / unsave |
| GET | `/api/checklist` | ✅ | Get checklist state |
| POST | `/api/checklist/toggle/:itemId` | ✅ | Toggle item |
| PUT | `/api/checklist` | ✅ | Bulk save |
| GET | `/health` | ❌ | Server status |
