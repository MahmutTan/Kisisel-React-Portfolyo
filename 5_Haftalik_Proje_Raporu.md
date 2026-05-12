# React Portfolyo Projesi - Geliştirme Raporu

## Projenin Amacı ve Kapsamı
Bu proje, modern web teknolojilerini (React, Tailwind CSS, Vite) kullanarak bir geliştiricinin yeteneklerini, hizmetlerini ve geçmiş projelerini sergileyebileceği interaktif, kişisel bir **Portfolyo Uygulaması (SPA)** geliştirmeyi amaçlamaktadır. 

**Projenin temel işlevi:** Geliştiricinin dijital özgeçmişi olarak çalışarak, kullanıcılara yetkinliklerini, deneyimlerini ve çalışmalarını profesyonel, modern ve temiz bir kullanıcı arayüzü ile sunmaktır. Amacımız sadece statik bilgiler veren bir sayfa değil; aynı zamanda estetik, yüksek performanslı ve kullanıcının etkileşime girebileceği (animasyonlar, filtreler) modern standartların tüm gerekliliklerini sağlayan bir web sitesi inşa etmektir. 

**Ekstra Özellikler / İleri Dönük Adımlar:** Proje esnek bir yapıyla kodlanmış olup, kullanıcı sisteme girdiği an kendi göz zevkine uyan **Aydınlık/Karanlık Tema (Light/Dark Mode)** seçeneğini deneyimleyebilecektir. Bu özellik için CSS renk yapıları şimdiden sisteme özel framework değişkenleri ile dahil edilmiştir ve önümüzdeki geliştirmede doğrudan bir buton ile tetiklenecektir.

---

## 1. Hafta: Kurulum, Altyapı ve Temel Konfigürasyon
*(Geçtiğimiz hafta teslim edildiği şekliyle)*
- `Vite` ile React projesi başlatılarak, `Tailwind CSS v4` ve `ESLint` entegre edildi.
- Projenin `package.json` üzerinden gerekli bağımlılıkları oluşturuldu ve dizin yapısı (`src`, `public`, `assets`) hazırlandı.
- Boş bir geliştirme ortamı ayağa kaldırılarak temel "Hello World" çıktısı alındı.

---

## 2. Hafta: Light/Dark Tema, Component Yapısı, Tasarım Sistemi ve Responsive Ekran Uyumu

### Aydınlık/Karanlık Tema (Light/Dark Mode) Toggle
Bu hafta header'a animasyonlu bir **🌙/☀️ tema butonu** eklenerek kullanıcının tek tuşla aydınlık ve karanlık tema arasında geçiş yapması sağlandı. Tercih `localStorage`'da saklanır, sayfa yenilendiğinde korunur. İlk ziyarette işletim sisteminin tema ayarı (`prefers-color-scheme`) okunarak otomatik başlatılır. Tailwind CSS v4'ün `@custom-variant dark` kuralı ile class-tabanlı dark mode aktifleştirildi. Flash engellemek için `index.html`'e erken çalışan inline script eklendi.

---

### Projede Kullanılan Component'ler ve Sabit Elemanlar

| # | Bileşen | Görevi | Kullanıldığı Yerler |
|---|---------|--------|-------------------|
| 1 | **`App`** | Ana bileşen. State yönetimi (tema, filtre, mobil menü), sayfa düzeni. | `main.jsx` tarafından render edilir |
| 2 | **`Title`** | Bölüm başlıkları (`<h2>`). Responsive boyut (`text-5xl` → `md:text-6xl`), dark mode desteği. | Hakkımda, Yetenekler, Hizmetler, İletişim |
| 3 | **`GlassCard`** | Cam efektli kart. Başlık, açıklama, hover gradient, dark mode. | Yetenekler (3 kart), Hizmetler (3 kart) |
| 4 | **`Field`** | Floating label animasyonlu form alanı. `input` veya `textarea`. | İletişim formu (Ad, E-posta, Mesaj) |
| — | **Arka Plan Süsleri** | Dark modda bulanık mor daireler, light modda gradient zemin. `fixed`, `pointer-events-none`. | Tüm sayfa arka planı |
| — | **Yukarı Çık Butonu (↑)** | Sayfanın sağ altında sabit mor buton, tıklanınca en başa kaydırır. | Tüm ekranlarda sabit |
| — | **Tema Toggle (🌙/☀️)** | Animasyonlu tema değiştirme butonu. | Desktop: menü yanında, Mobil: hamburger yanında |

---

### Bölüm Bölüm Responsive Davranışlar
Projede **1 ana sayfa (SPA)** bulunur. Tailwind CSS `md:` (≥768px) ve `lg:` (≥1024px) breakpoint'leri kullanılarak her bölüm responsive hale getirildi.

| Bölüm | Masaüstü (≥1024px) | Tablet (≥768px) | Mobil (<768px) |
|-------|-------------------|-----------------|---------------|
| **Navbar** | Linkler yatay, tema + "Hadi Görüşelim" sağda | Aynı | Hamburger menü + tema butonu |
| **Hero** | Görsel `max-w-[22rem]`, başlık `text-5xl` | Görsel `max-w-[18rem]` | Görsel `max-w-[14rem]`, başlık `text-4xl` |
| **Hakkımda** | 2 kolon — fotoğraf sol, yazılar sağ | 2 kolon | Tek kolon — fotoğraf üstte, yazılar altta |
| **Yetenekler** | 3 kolon (`md:grid-cols-3`) | 3 kolon | Tek kolon — kartlar alt alta |
| **Portfolyo** | 3 kolon (`lg:grid-cols-3`) | 2 kolon (`md:grid-cols-2`) | Tek kolon — kartlar alt alta |
| **Hizmetler** | 3 kolon (`md:grid-cols-3`) | 3 kolon | Tek kolon — kartlar alt alta |
| **İletişim** | 2 kolon — form sol, bilgi kartı sağ | 2 kolon | Tek kolon — form üstte, bilgi altta |
| **Footer** | Ortalı, değişmez | Ortalı | Ortalı |

**Bölüm Detayları:**
- **Navbar:** Masaüstünde 5 link (Hakkımda, Yetenekler, Portfolyo, Hizmetler, İletişim) yatay olarak ortada sıralanır, sağda tema butonu ve iletişim butonu yer alır. Mobilde tüm linkler gizlenip 3 çizgili hamburger ikona dönüşür; tıklanınca yukarıdan aşağı kayan panel açılır ve ikon "X" şekline döner.
- **Hero:** Kapak görseli (laptop) ekran genişliğine göre 3 kademeli boyut alır (22rem → 18rem → 14rem). "Mahmut Tan" başlığı masaüstünde `5xl`, mobilde `4xl` boyutuna küçülür.
- **Hakkımda:** Geniş ekranda profil fotoğrafı (80×80 yuvarlak çerçeve, etrafında dönen kesikli çember) sol tarafta, 3 tanıtım paragrafı sağ tarafta yan yana durur. Mobilde fotoğraf (64×64'e küçülür) üste, paragraflar alta geçer.
- **Yetenekler & Hizmetler:** 3 adet `GlassCard` masaüstü ve tablette yan yana 3 kolon, mobilde alt alta tek kolon. Kartlar arası `gap-8` boşluk her durumda korunur.
- **Portfolyo:** Filtre butonları tüm ekranlarda `flex-wrap` ile sığmayınca alt satıra geçer. Proje kartları masaüstünde 3, tablette 2, mobilde 1 kolon. Görseller `h-80` sabit yükseklikle oranını korur.
- **İletişim:** Masaüstü ve tablette sol kolonda form (3 adet `Field` component'i + Gönder butonu), sağ kolonda kişisel bilgi kartı (isim, ünvan, mail, lokasyon, sosyal medya linkleri). Mobilde form üstte, bilgi kartı altta.
- **Footer:** Tüm ekranlarda ortalı ve dikey. `px-6` ile mobilde kenarlara yapışması engellenir.

> **Genel kural:** Ekran daraldıkça yan yana duran kolonlar alt alta geçer, yazı boyutları küçülür, filtre butonları `flex-wrap` ile satır atlayarak taşmaz.

---

### Tasarım Sistemi
- **Renkler:** Zemin `slate-50`, metin `slate-900`, vurgu `purple-500/600`, tamamlayıcı `indigo-50/600`.
- **Glassmorphism:** `backdrop-blur-md` + `bg-white/80` yarı saydam kartlar.
- **Köşeler:** `rounded-2xl` (kartlar), `rounded-3xl` (formlar).
- **Gölgeler:** `shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]` ile derinlik efekti.
- **Dark Mode:** Tüm bileşenlerde `dark:` prefix atamaları (`dark:bg-[#0a0a0f]`, `dark:text-white` vb.).

## 3. ve 4. Hafta: Responsive Altyapı ve Mikro-Etkileşimler (Animasyonlar)

Bu iki haftalık süreçte, uygulamanın hem farklı cihaz ekranlarına kusursuz uyum sağlaması hem de kullanıcı eylemlerine (tıklama, üzerine gelme) dinamik tepkiler vermesi hedeflenmiştir. 

---

### Teknik Yapılandırma Özeti

| Kapsam | Odak Noktası | Teknik Çözüm |
|--------|--------------|--------------|
| **Cihaz Uyumu** | Masaüstü, Tablet, Mobil | CSS Grid & Flexbox, Tailwind `md:` / `lg:` breakpoint'leri |
| **Görsel Tepkime** | Proje & Hizmet Kartları | `group-hover:scale-110`, `hover:-translate-y-2` (Yükselme/Büyüme) |
| **Kullanıcı Deneyimi**| Formlar & Görseller | Yüzen Etiketler (`peer-focus`), Kararma Efekti (`opacity` geçişleri) |

---

### Öne Çıkan Geliştirmeler

**Adım Adım Entegrasyonlar:**
- **Esnek Izgara (Grid) Sistemi:** Projedeki tüm kart ve listeler; geniş ekranlarda 3 kolon (`lg:grid-cols-3`), tabletlerde 2 kolon (`md:grid-cols-2`) ve mobilde tek kolon olacak biçimde yeniden programlandı.
- **Akıllı Ölçeklendirme:** "Mobile-First" mantığıyla, özellikle "Hero" (Kapak) ve "Hakkımda" bölümlerindeki resim/metin oranları, taşmaları engellemek adına cihaz boyutuna göre dinamik olarak sınırlandırıldı.
- **Akıcı Animasyonlar:** Kullanıcı imleci proje görsellerine veya butonlara yaklaştırdığında, öğelerin göze batmadan (%10 oranında) büyümesi veya hafifçe yukarı sıçraması sağlandı (`transition-all`, `duration-500`).
- **Gelişmiş Form Görselliği:** İletişim bölümündeki veri giriş alanlarına tıklandığı an, açıklama metinlerinin (placeholder) şık bir kayma efektiyle köşeye çekildiği "Floating Label" tasarımı uygulandı.

> **Geliştirme Kuralı:** Sistem, ekranı daraltırken düzenin bozulmasını engellerken; animasyonların ani değil, akıcı (smooth) bir Premium hissiyat yaratacak zamanlamayla çalışmasını sağlar.

## 5. Hafta: Dinamik Fonksiyon Blokları, Filtreleme ve Son Revizyonlar

Bu süreçte uygulama, statik bir belgeden çıkarılarak interaktif bir SPA (Single Page Application) yapısına dönüştürüldü. Yazılım mimarisindeki kritik işlevler ve durum yönetimleri kodlandı.

---

### React Entegrasyonları ve JS Fonksiyonları

| Özellik | Kullanılan React Hook / JS | Görevi |
|---------|-----------------------------|--------|
| **Kategori Filtreleme** | `useState` & `useMemo` | Seçilen kategoriye göre portfolyo verilerini anında süzer ve günceller. |
| **Mobil Hamburger Menü** | `useState` (`setMobileMenuOpen`) | Menünün açık/kapalı durumunu yönetir, açılış animasyonunu tetikler. |
| **Pürüzsüz Kaydırma** | `window.scrollTo` (Smooth) | Linklere tıklandığında sayfayı hedef bölüme yumuşak bir akışla kaydırır. |

---

### Tamamlanan Geliştirmeler

**Adım Adım Yapılandırmalar:**
- **Dinamik Portfolyo Filtreleme:** Projelerin filtrelenmesi için `useState` ve `useMemo` kancaları eklendi. Kullanıcı bir kategori seçtiğinde, sayfa yenilenmeden sadece ilgili projeler listelenir ve aktif buton mor renkle vurgulanır.
- **Animasyonlu Mobil Menü:** Çizgi şeklindeki hamburger ikona tıklandığında, X ikonuna dönüşmesi ve gizli menü linklerinin yukarıdan aşağı doğru (`max-h-96 opacity-100`) yumuşakça açılması için olaylar (events) bağlandı.
- **Yumuşak Sayfa Geçişleri (Smooth Scroll):** Navigasyon linklerine tıklandığında ekranın aniden atlaması yerine `behavior: "smooth"` parametresiyle ilgili bölüme sinema şeridi gibi akması sağlandı. Aynı özellik "Yukarı Çık" butonuna da entegre edildi.
- **Yayın Öncesi Optimizasyonu:** Projedeki gereksiz deneme kodları ve test değişkenleri temizlenerek uygulama, tam optimize edilmiş üretim (build) sürümüne hazırlandı.

> **Geliştirme Özeti:** Tüm dinamik işlemler sayfa yenilenmesine gerek kalmadan (React felsefesine uygun olarak) tasarlanmış olup, uygulamanın performansı ve kullanıcı deneyimi maksimum seviyeye çıkarılmıştır.
