# Gunakan image Nginx resmi sebagai base image
FROM nginx:alpine

# Hapus file konfigurasi default Nginx
RUN rm /etc/nginx/conf.d/default.conf

# Salin file konfigurasi Nginx kustom Anda
# Ini akan mengarahkan Nginx untuk menyajikan file dari /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Salin semua file statis (HTML, CSS, JS) ke direktori Nginx
# Direktori ini adalah tempat Nginx mencari file untuk disajikan
COPY . /usr/share/nginx/html

# Ekspos port 80 (port HTTP standar)
EXPOSE 80

# Perintah default untuk menjalankan Nginx ketika kontainer dimulai
CMD ["nginx", "-g", "daemon off;"]