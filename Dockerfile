# Node.js 18 LTS kullan
FROM node:18-alpine

# Çalışma dizinini ayarla
WORKDIR /app

# Sistem bağımlılıklarını yükle (Expo için gerekli)
RUN apk add --no-cache \
    git \
    python3 \
    make \
    g++

# package.json ve package-lock.json dosyalarını kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm install

# Proje dosyalarını kopyala
COPY . .

# Expo web için port (Expo varsayılan web portu)
EXPOSE 19006

# Environment değişkenleri
ENV NODE_ENV=development
ENV EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0

# Expo web sunucusunu başlat
CMD ["npx", "expo", "start", "--web", "--host", "0.0.0.0"]

