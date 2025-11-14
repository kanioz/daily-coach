# Docker ile Çalıştırma

Bu projeyi Docker kullanarak çalıştırmak için aşağıdaki adımları izleyin.

## Gereksinimler

- Docker Desktop (veya Docker Engine + Docker Compose)
- En az 4GB RAM (önerilen)

## Hızlı Başlangıç

### Docker Compose ile (Önerilen)

1. **Container'ı build edin ve çalıştırın:**
   ```bash
   docker-compose up --build
   ```

2. **Arka planda çalıştırmak için:**
   ```bash
   docker-compose up -d --build
   ```

3. **Container'ı durdurmak için:**
   ```bash
   docker-compose down
   ```

4. **Logları görmek için:**
   ```bash
   docker-compose logs -f
   ```

### Docker CLI ile

1. **Docker image'ı build edin:**
   ```bash
   docker build -t gunluk-koc .
   ```

2. **Container'ı çalıştırın:**
   ```bash
   docker run -p 19006:19006 -v $(pwd):/app -v /app/node_modules gunluk-koc
   ```

   Windows PowerShell için:
   ```powershell
   docker run -p 19006:19006 -v ${PWD}:/app -v /app/node_modules gunluk-koc
   ```

## Erişim

Uygulama çalıştıktan sonra tarayıcınızda şu adrese gidin:

- **Web:** http://localhost:19006

## Notlar

- İlk build işlemi biraz zaman alabilir (bağımlılıkların yüklenmesi)
- Hot reload aktif, kod değişiklikleri otomatik olarak yansır
- Container içindeki `node_modules` volume olarak mount edilmiştir (performans için)

## Sorun Giderme

### Port zaten kullanılıyor hatası

Eğer 19006 portu kullanılıyorsa, `docker-compose.yml` dosyasındaki port numarasını değiştirebilirsiniz:

```yaml
ports:
  - "19007:19006"  # Sol taraf host portu, sağ taraf container portu
```

### Container başlamıyor

1. Logları kontrol edin:
   ```bash
   docker-compose logs
   ```

2. Container'ı yeniden build edin:
   ```bash
   docker-compose down
   docker-compose up --build
   ```

### node_modules sorunları

Eğer bağımlılık sorunları yaşıyorsanız:

```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```

## Production Build

Production için web build almak isterseniz:

1. Container içine girin:
   ```bash
   docker-compose exec app sh
   ```

2. Web build oluşturun:
   ```bash
   npx expo export:web
   ```

3. Build dosyaları `web-build` klasöründe oluşacaktır.

