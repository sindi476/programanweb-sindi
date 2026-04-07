# Kalkulator Full-Stack Project 🚀

Aplikasi ini adalah setup lengkap web application menggunakan perpaduan **Vite + React (Frontend)**, **Golang + Gin + Gorm (Backend)**, serta menggunakan infrastruktur **PostgreSQL** dan **Docker**.

## 📂 Struktur Lingkungan

Project menggunakan Docker Compose untuk memudahkan eksekusi terpisah antara `development`, `staging`, dan `production`:
1. `docker-compose.dev.yml` -> Menggunakan Hot Reloader/Dev Server bawaan bahasa (Vite server & Go file watcher/runner)
2. `docker-compose.staging.yml` -> Simulasi environment yang sesungguhnya dengan port dan security standard.
3. `docker-compose.prod.yml` -> Environment yang dioptimasi dan ter-compile utuh.

## 💻 Panduan Menjalankan via Docker

Untuk menjalankan project, buka terminal Anda di Root layer project, kemudian eksekusikan instruksi ini.

### 1. Mode Development (Coding secara Live)
Mode ini sangat cocok saat Anda menulis ulang kode, container otomatis menyesuaikan.
```bash
docker-compose -f docker-compose.dev.yml up -d --build
```
Akses yang terbuka:
- **Frontend Vite URL**: http://localhost:5173
- **Backend API URL**: http://localhost:8080/api/hello
- **Koneksi Database**: `localhost:5432` (kredensial `postgres`:`postgres_dev_pass`)

### 2. Mode Production (Ter-compile Sepenuhnya)
Khusus untuk simulasi penyajian riil, container memakan resource yang lebih rendah karena kode telah dicompile dan dibungkus NGINX / Alpine.
```bash
# Pastikan Anda mengatur Environment Variables DB_USER dan DB_PASSWORD terlebih dahulu 
docker-compose -f docker-compose.prod.yml up -d --build
```
Akses yang terbuka:
- **Web Full Application**: http://localhost

## 🔧 Panduan Pipeline CI/CD

Pipeline dikonfigurasi melalui `.gitlab-ci.yml`. Workflow berjalan sebagai berikut:
- Commit dan Push pada *branch* `develop` otomatis ditangkap GitLab Runner -> *Build*, *Test*, Deploy secara senyap ke **Staging**.
- Commit dan Push ke *branch* `main` otomatis di-*Build* dan *Test* tapi memerlukan **Manual Click** Approval di Dashboard Gitlab Anda sebelum mendeploy ke Production.
