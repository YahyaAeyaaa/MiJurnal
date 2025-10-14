# ---------- Step 1: Build React app ----------
FROM node:22-alpine AS build

WORKDIR /app

# Salin file dependency terlebih dahulu agar caching lebih optimal
COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

RUN npm run build

# (Opsional) Debug: cek isi folder build
RUN ls -lah /app/dist

# ---------- Step 2: Serve via Nginx ----------
FROM nginx:alpine

# Hapus default config nginx dan ganti dengan milik kita (opsional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]