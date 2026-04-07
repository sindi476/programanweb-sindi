# Tahap 1: Build menggunakan Node.js
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Tahap 2: Menjalankan menggunakan Nginx
FROM nginx:alpine
# Asumsi Vite hasil build ada di folder dist
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
