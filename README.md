# GÃ¼nlÃ¼k KoÃ§ - KiÅŸiselleÅŸtirilmiÅŸ GÃ¼nlÃ¼k KoÃ§ UygulamasÄ±

React Native ve Expo kullanÄ±larak geliÅŸtirilmiÅŸ, hem iOS hem de Android'de Ã§alÄ±ÅŸan kiÅŸiselleÅŸtirilmiÅŸ gÃ¼nlÃ¼k koÃ§ uygulamasÄ±.

## Ã–zellikler

### Sabah SorularÄ±
Her sabah kullanÄ±cÄ±ya 3 soru sorar:
- **BugÃ¼n ne hissediyorsun?** - Duygusal durum takibi
- **En Ã¶nemli gÃ¶revin?** - GÃ¼nlÃ¼k hedef belirleme
- **Kendine notun?** - KiÅŸisel notlar

### AkÅŸam Analizi
AkÅŸam saatlerinde:
- GÃ¼nÃ¼n analizi yapÄ±lÄ±r
- Ã–zet rapor oluÅŸturulur
- Sabah cevaplarÄ± gÃ¶zden geÃ§irilir

### Analiz ve Raporlama
- **GÃ¼nlÃ¼k Analiz**: GÃ¼nlÃ¼k kayÄ±tlarÄ±n analizi
- **AylÄ±k Analiz**: AylÄ±k trendler ve istatistikler
- **YÄ±llÄ±k Analiz**: YÄ±llÄ±k geliÅŸim takibi
- **Uzun Vadeli Analiz**: TÃ¼m kayÄ±tlarÄ±n kapsamlÄ± analizi

### GeÃ§miÅŸ KayÄ±tlar
- TÃ¼m kayÄ±tlarÄ±n gÃ¶rÃ¼ntÃ¼lenmesi
- DetaylÄ± kayÄ±t inceleme
- Tarih bazlÄ± filtreleme

## Kurulum

### Gereksinimler
- Node.js (v14 veya Ã¼zeri)
- npm veya yarn
- Expo CLI
- iOS iÃ§in: Xcode (Mac gerekli)
- Android iÃ§in: Android Studio

### AdÄ±mlar

1. BaÄŸÄ±mlÄ±lÄ±klarÄ± yÃ¼kleyin:
\\\ash
npm install
\\\

2. UygulamayÄ± baÅŸlatÄ±n:
\\\ash
npm start
\\\

3. Platform seÃ§in:
- iOS iÃ§in: 
pm run ios
- Android iÃ§in: 
pm run android
- Web iÃ§in: 
pm run web

## Teknolojiler

- **React Native**: Cross-platform mobil uygulama framework'Ã¼
- **Expo**: React Native geliÅŸtirme platformu
- **React Navigation**: Navigasyon kÃ¼tÃ¼phanesi
- **AsyncStorage**: Yerel veri saklama
- **date-fns**: Tarih iÅŸlemleri
- **Expo Linear Gradient**: Gradient arka planlar

## Proje YapÄ±sÄ±

\\\
gunluk-koc/
â”œâ”€â”€ App.js                 # Ana uygulama dosyasÄ±
â”œâ”€â”€ screens/               # Ekran bileÅŸenleri
â”‚   â”œâ”€â”€ MorningQuestionsScreen.js
â”‚   â”œâ”€â”€ EveningAnalysisScreen.js
â”‚   â”œâ”€â”€ AnalyticsScreen.js
â”‚   â””â”€â”€ HistoryScreen.js
â”œâ”€â”€ services/              # Servis katmanÄ±
â”‚   â””â”€â”€ storageService.js  # Veri saklama servisi
â””â”€â”€ assets/                # GÃ¶rseller ve ikonlar
\\\

## KullanÄ±m

1. **Sabah**: Her sabah uygulamayÄ± aÃ§Ä±n ve 3 soruyu cevaplayÄ±n
2. **AkÅŸam**: AkÅŸam saatlerinde gÃ¼nÃ¼n analizini yapÄ±n ve Ã¶zet rapor oluÅŸturun
3. **Analiz**: Analiz sekmesinden gÃ¼nlÃ¼k, aylÄ±k veya yÄ±llÄ±k analizleri gÃ¶rÃ¼ntÃ¼leyin
4. **GeÃ§miÅŸ**: GeÃ§miÅŸ kayÄ±tlarÄ±nÄ±zÄ± inceleyin ve geliÅŸiminizi takip edin

## Veri Saklama

TÃ¼m veriler cihazda yerel olarak (AsyncStorage) saklanÄ±r. Veriler:
- KiÅŸisel ve gizlidir
- Ä°nternet baÄŸlantÄ±sÄ± gerektirmez
- Cihaz deÄŸiÅŸikliÄŸinde yedekleme Ã¶nerilir

## Lisans

Bu proje kiÅŸisel kullanÄ±m iÃ§in geliÅŸtirilmiÅŸtir.

## KatkÄ±da Bulunma

KatkÄ±larÄ±nÄ±zÄ± bekliyoruz! LÃ¼tfen pull request gÃ¶ndermeden Ã¶nce deÄŸiÅŸikliklerinizi test edin.
