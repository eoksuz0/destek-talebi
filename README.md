# Destek Talebi Yönetim Paneli

Bir e-ticaret / SaaS şirketinin müşteri destek ekibi için geliştirilmiş dahili destek talebi (support ticket) yönetim paneli. Kullanıcılar yeni talep oluşturabilir, talepleri arayıp filtreleyebilir, durumlarını güncelleyebilir ve silebilir.

**Canlı demo:** [buraya canlı link gelecek](#)

## Kullanılan Teknolojiler

- **React** (Vite ile kuruldu)
- **react-hook-form** — form yönetimi ve validasyon
- **localStorage** — veri kalıcılığı
- **CSS** — stil (ek kütüphane yok)

State yönetiminde yalnızca `useState` ve `useEffect` kullanıldı.

## Kurulum

```bash
git clone https://github.com/KULLANICI_ADI/destek-talebi.git
cd destek-talebi
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

## Tamamlanan Özellikler

### Talep oluşturma formu
- Talep başlığı (zorunlu, 5–80 karakter), kategori, öncelik ve açıklama (zorunlu, en az 15 karakter) alanları
- Kategori **Ödeme Sorunu** seçildiğinde görünen, koşullu zorunlu **Sipariş Numarası** alanı (en az 6 karakter). Kategori değişince alan gizlenir ve validasyonu da kalkar.
- Validasyon hataları `alert()` yerine her alanın altında gösterilir
- Başarılı gönderimde yeni talep listenin en üstüne eklenir ve form `reset()` ile temizlenir

### Talep listesi
- Her kartta başlık, kategori, renk kodlu öncelik rozeti (Düşük / Orta / Acil), oluşturulma tarihi, ID ve varsa sipariş numarası
- Kart üzerinden durum değiştirme: **Açık → İnceleniyor → Çözüldü**
- Talep silme

### Özet kartları, arama ve filtreleme
- Toplam, açık ve acil talep sayıları canlı olarak gösterilir
- **Tümü / Açık / İnceleniyor / Çözüldü** durum sekmeleri (her sekmede talep sayısıyla)
- Başlığa göre büyük/küçük harf duyarsız anlık arama; arama ve durum filtresi birlikte çalışır

### Veri kalıcılığı ve yükleme
- Eklenen, güncellenen ve silinen talepler `localStorage`'da saklanır, sayfa yenilendiğinde korunur
- İlk açılışta, veriler bir API'den geliyormuş gibi 800ms yükleme göstergesi gösterilir

### Boş durumlar
- Hiç talep yokken: "Henüz destek talebi yok"
- Arama/filtre sonucu boşken: "Arama kriterlerinize uygun destek talebi bulunamadı" ve **Filtreleri Temizle** butonu

## Teknik Kararlar

- **Türetilmiş veri:** Özet kartlarındaki sayılar ve filtrelenmiş liste için ayrı state tutulmadı; her render'da `tickets` listesinden hesaplanıyor.
- **State'in konumu:** Talepler, form ve listenin ortak üst bileşeni olan `App`'te tutuluyor; ekleme, durum güncelleme ve silme fonksiyonları alt bileşenlere props ile iletiliyor.
- **localStorage senkronizasyonu:** İki ayrı `useEffect` var. İlki açılışta 800ms sonra kayıtlı veriyi okuyor; ikincisi `tickets` her değiştiğinde kaydediyor. İkincisi, yükleme bitmeden çalışıp kayıtlı veriyi boş listeyle ezmesin diye `isLoading` kontrolüyle korunuyor.
- **Koşullu alan:** `useForm({ shouldUnregister: true })` sayesinde Sipariş Numarası alanı gizlendiğinde değeri ve validasyon kuralı formdan kalkıyor.
- **Değişmezlik:** State hiçbir zaman doğrudan değiştirilmiyor; güncellemeler `map`, `filter` ve spread (`...`) ile yeni dizi/nesne oluşturarak yapılıyor.

## Proje Yapısı

```
src/
├── App.jsx                  # State, localStorage, filtreleme ve sayfa düzeni
├── index.css                # Tüm stiller
├── main.jsx                 # Uygulamanın giriş noktası
└── components/
    ├── SummaryCards.jsx     # Toplam / Açık / Acil özet kartları
    ├── TicketForm.jsx       # react-hook-form ile talep oluşturma formu
    ├── TicketFilters.jsx    # Arama kutusu ve durum sekmeleri
    ├── TicketList.jsx       # Talep listesi
    ├── TicketCard.jsx       # Tek bir talep kartı
    └── EmptyState.jsx       # Boş durum ekranı
```

## Örnek Veri Yapısı

```json
{
  "id": "1733820192000",
  "title": "Kredi kartı ile ödeme yaparken hata alıyorum",
  "category": "Ödeme Sorunu",
  "orderNumber": "SIP-84920",
  "priority": "Acil",
  "description": "3D Secure ekranından sonra sayfa beyaz ekranda kalıyor.",
  "status": "Açık",
  "createdAt": "10.12.2026 14:30"
}
```