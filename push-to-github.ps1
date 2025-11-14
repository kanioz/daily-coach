# GitHub'a Push Etme Script'i
# Bu script'i çalıştırmadan önce GitHub'da bir repository oluşturmanız gerekiyor

Write-Host "=== GitHub'a Push Etme Script'i ===" -ForegroundColor Cyan
Write-Host ""

# Git'in yüklü olup olmadığını kontrol et
try {
    $gitVersion = git --version
    Write-Host "✓ Git bulundu: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git yüklü değil! Lütfen önce Git'i kurun: https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "GitHub repository URL'inizi girin (örn: https://github.com/kanioz/daily-coach.git):" -ForegroundColor Yellow
$repoUrl = Read-Host

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "✗ Repository URL'i boş olamaz!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "İşlemler başlatılıyor..." -ForegroundColor Cyan

# Git repository'sini başlat (eğer yoksa)
if (-not (Test-Path .git)) {
    Write-Host "1. Git repository'si başlatılıyor..." -ForegroundColor Yellow
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ Git init başarısız!" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Git repository başlatıldı" -ForegroundColor Green
} else {
    Write-Host "✓ Git repository zaten mevcut" -ForegroundColor Green
}

# Dosyaları stage'e ekle
Write-Host ""
Write-Host "2. Dosyalar stage'e ekleniyor..." -ForegroundColor Yellow
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Git add başarısız!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dosyalar eklendi" -ForegroundColor Green

# Commit yap
Write-Host ""
Write-Host "3. Commit yapılıyor..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Günlük Koç uygulaması"
git commit -m $commitMessage
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠ Commit başarısız (muhtemelen değişiklik yok)" -ForegroundColor Yellow
} else {
    Write-Host "✓ Commit yapıldı" -ForegroundColor Green
}

# Branch adını main olarak ayarla
Write-Host ""
Write-Host "4. Branch adı ayarlanıyor..." -ForegroundColor Yellow
git branch -M main
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠ Branch adı ayarlanamadı" -ForegroundColor Yellow
} else {
    Write-Host "✓ Branch adı 'main' olarak ayarlandı" -ForegroundColor Green
}

# Remote ekle
Write-Host ""
Write-Host "5. Remote repository ekleniyor..." -ForegroundColor Yellow

# Önce mevcut remote'u kontrol et
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "⚠ Remote 'origin' zaten mevcut: $existingRemote" -ForegroundColor Yellow
    Write-Host "Mevcut remote'u değiştirmek ister misiniz? (E/H):" -ForegroundColor Yellow
    $replace = Read-Host
    if ($replace -eq "E" -or $replace -eq "e") {
        git remote remove origin
        Write-Host "✓ Eski remote kaldırıldı" -ForegroundColor Green
    } else {
        Write-Host "İşlem iptal edildi." -ForegroundColor Yellow
        exit 0
    }
}

git remote add origin $repoUrl
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Remote ekleme başarısız!" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Remote eklendi: $repoUrl" -ForegroundColor Green

# Push et
Write-Host ""
Write-Host "6. GitHub'a push ediliyor..." -ForegroundColor Yellow
Write-Host "⚠ Not: GitHub kullanıcı adı ve token/şifre istenebilir" -ForegroundColor Yellow
Write-Host ""
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓✓✓ Başarılı! Proje GitHub'a push edildi! ✓✓✓" -ForegroundColor Green
    Write-Host ""
    Write-Host "Repository URL: $repoUrl" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "✗ Push başarısız!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Olası nedenler:" -ForegroundColor Yellow
    Write-Host "1. GitHub kullanıcı adı/şifre yanlış" -ForegroundColor Yellow
    Write-Host "2. GitHub artık şifre ile push'u desteklemiyor, Personal Access Token kullanmanız gerekiyor" -ForegroundColor Yellow
    Write-Host "3. Repository URL'i yanlış" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Token oluşturmak için: https://github.com/settings/tokens" -ForegroundColor Cyan
}

