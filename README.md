# DIY Platform (Express + EJS + PostgreSQL)

Web app CRUD platform DIY (authors & posts) dengan server-side rendering menggunakan EJS dan database PostgreSQL.

## Tech Stack
- Node.js
- Express
- EJS
- PostgreSQL (pg)

## Cara Menjalankan
```bash
npm install
```

1. Buat database `DIYPlatform` di PostgreSQL.
2. Sesuaikan kredensial di `db/config.js`.
3. Setup & seed:
```bash
node db/setup.js
node db/seed.js
```
4. Jalankan aplikasi:
```bash
node app.js
```

Buka http://localhost:3000
