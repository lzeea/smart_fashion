# 📘 MANUAL BOOK
# SMART FASHION RECOMMENDATION SYSTEM

**Versi:** 1.0  
**Tanggal:** 2024  
**Dibuat untuk:** UAS Sistem Cerdas - Semester 5  
**Program Studi:** S1 Teknik Informatika

---

## 📑 DAFTAR ISI

1. [Pendahuluan](#1-pendahuluan)
2. [Overview Sistem](#2-overview-sistem)
3. [Struktur Website](#3-struktur-website)
4. [Fitur Lengkap](#4-fitur-lengkap)
5. [Panduan Penggunaan](#5-panduan-penggunaan)
6. [Sistem Rule-Based AI](#6-sistem-rule-based-ai)
7. [Struktur File & Kode](#7-struktur-file--kode)
8. [Troubleshooting](#8-troubleshooting)
9. [FAQ](#9-faq)
10. [Kesimpulan](#10-kesimpulan)

---

## 1. PENDAHULUAN

### 1.1 Tentang Aplikasi

**Smart Fashion Recommendation System** adalah aplikasi web berbasis **Rule-Based Artificial Intelligence** yang dirancang untuk memberikan rekomendasi outfit yang personal dan sesuai dengan preferensi pengguna. Aplikasi ini menggunakan sistem cerdas sederhana namun efektif untuk menganalisis kombinasi berbagai faktor seperti warna kulit, style favorit, budget, body shape, occasion, cuaca, mood, dan preferensi lainnya.

### 1.2 Tujuan Aplikasi

- Membantu pengguna memilih outfit yang sesuai dengan warna kulit mereka
- Memberikan rekomendasi berdasarkan style favorit dan budget
- Menyediakan tips styling yang praktis dan relevan
- Menjadi contoh implementasi Rule-Based AI dalam fashion recommendation

### 1.3 Teknologi yang Digunakan

- **HTML5** - Struktur dan markup halaman web
- **CSS3** - Styling modern dan responsif dengan animasi
- **JavaScript (Vanilla)** - Logika dan interaktivitas
- **Rule-Based AI** - Sistem cerdas berbasis aturan

---

## 2. OVERVIEW SISTEM

### 2.1 Arsitektur Sistem

Sistem ini menggunakan arsitektur **client-side** sederhana dengan 3 komponen utama:

```
┌─────────────────┐
│   HTML (UI)     │  ← Interface pengguna
├─────────────────┤
│   CSS (Styling) │  ← Tampilan visual
├─────────────────┤
│  JavaScript     │  ← Logika & AI Engine
│  (Rule-Based)   │
└─────────────────┘
```

### 2.2 Alur Kerja Sistem

1. **Input Pengguna** → User mengisi form dengan preferensi
2. **Rule Processing** → Sistem memproses input menggunakan rule-based engine
3. **Pattern Matching** → Engine mencocokkan kombinasi input dengan aturan
4. **Output Generation** → Sistem menghasilkan rekomendasi lengkap

### 2.3 Keunggulan Sistem

✅ **Tidak Perlu Instalasi** - Bisa langsung dibuka di browser  
✅ **Responsif** - Bekerja di desktop, tablet, dan mobile  
✅ **Cepat** - Proses rekomendasi instan tanpa loading  
✅ **Personal** - Rekomendasi disesuaikan dengan banyak faktor  
✅ **User-Friendly** - Interface yang mudah dipahami

---

## 3. STRUKTUR WEBSITE

Website ini terdiri dari **3 halaman utama**:

### 3.1 Halaman 1: Home Page (`index.html`)

**Fungsi:** Halaman utama yang menjelaskan aplikasi

**Isi:**
- Header dengan navigasi
- Hero section dengan deskripsi aplikasi
- Section "Bagaimana Cara Kerjanya?" (3 langkah)
- Footer

**Fitur:**
- Animasi floating fashion cards
- Tombol "Mulai Rekomendasi" yang mengarah ke halaman rekomendasi
- Desain modern dengan gradient

### 3.2 Halaman 2: Rekomendasi (`rekomendasi.html`)

**Fungsi:** Halaman utama untuk mendapatkan rekomendasi outfit

**Isi:**
- Form input lengkap dengan 10+ field
- Section hasil rekomendasi yang muncul setelah submit
- Tombol reset untuk mencoba lagi

**Fitur:**
- Form yang comprehensive dengan validasi
- Hasil rekomendasi yang detail dan informatif
- Animasi slide-in saat hasil muncul

### 3.3 Halaman 3: About (`about.html`)

**Fungsi:** Halaman informasi tentang aplikasi

**Isi:**
- Deskripsi aplikasi
- Teknologi yang digunakan
- Fitur utama
- Tujuan & manfaat
- Informasi pembuat
- Cara kerja sistem
- CTA untuk mencoba aplikasi

---

## 4. FITUR LENGKAP

### 4.1 Fitur Utama (Wajib)

#### 4.1.1 Warna Kulit 🎨
**Tujuan:** Menyesuaikan warna pakaian dengan warna kulit

**Pilihan:**
- Putih
- Sawo Matang
- Coklat
- Gelap

**Cara Kerja:**
Sistem akan memberikan rekomendasi warna yang cocok berdasarkan color theory. Misalnya:
- Kulit putih → Navy, Pastel Pink, Mint Green
- Kulit sawo matang → Navy, Olive, Mustard, Terracotta

#### 4.1.2 Style Favorit ✨
**Tujuan:** Menentukan jenis outfit yang akan direkomendasikan

**Pilihan:**
- Casual
- Formal
- Streetwear
- Elegant
- Bohemian

**Cara Kerja:**
Setiap style memiliki item pakaian dan tips styling yang berbeda. Sistem akan menyesuaikan rekomendasi berdasarkan pilihan ini.

#### 4.1.3 Budget Maksimal 💰
**Tujuan:** Menyesuaikan rekomendasi dengan kemampuan finansial

**Input:** Angka dalam Rupiah (contoh: 150000)

**Kategori Budget:**
- **Rendah** (≤ Rp 200.000) → Budget Friendly
- **Sedang** (≤ Rp 500.000) → Mid Range
- **Tinggi** (≤ Rp 1.000.000) → Premium
- **Unlimited** (> Rp 1.000.000) → Luxury

**Cara Kerja:**
Sistem akan memfilter outfit berdasarkan kategori budget dan memberikan tips sesuai kemampuan.

### 4.2 Fitur Tambahan (Opsional)

#### 4.2.1 Bentuk Tubuh (Body Shape) 👤
**Tujuan:** Memberikan rekomendasi yang sesuai dengan bentuk tubuh

**Pilihan:**
- **Pear** → Atasan menarik perhatian ke bahu, bawahan lebih gelap
- **Rectangle** → Gunakan belt atau potongan yang memberi ilusi lekuk
- **Hourglass** → Tonjolkan pinggang dengan wrap dress atau high-waist
- **Inverted Triangle** → Seimbangkan bahu lebar dengan bawahan bervolume
- **Apple** → Atasan flowy V-neck, bawahan lebih fit

**Manfaat:**
Memberikan tips styling spesifik untuk setiap bentuk tubuh agar tampil lebih proporsional.

#### 4.2.2 Occasion / Acara 📅
**Tujuan:** Menyesuaikan outfit dengan acara yang akan dihadiri

**Pilihan:**
- **Hangout** → Outfit santai dan nyaman
- **Kampus** → Rapi tapi tetap casual
- **Kondangan** → Bahan mewah seperti satin atau brokat
- **Meeting** → Warna netral dan potongan formal
- **Travel** → Kenyamanan dan layering ringan
- **Photoshoot** → Fotogenik dengan kontras warna jelas
- **Daily Casual** → Basic sehari-hari yang mudah dipadupadankan

**Manfaat:**
Rekomendasi lebih relevan dengan konteks penggunaan.

#### 4.2.3 Cuaca / Suhu 🌤️
**Tujuan:** Menyesuaikan bahan dan layering dengan kondisi cuaca

**Pilihan:**
- **Panas** → Bahan breathable (katun/linen), hindari layering berlebihan
- **Hujan** → Outer anti air atau hoodie, alas kaki tidak licin
- **Dingin** → Layering (sweater, jaket, coat), warna hangat
- **Berawan** → Bebas eksplor, siapkan outer ringan

**Manfaat:**
Mencegah rekomendasi yang tidak praktis untuk cuaca tertentu.

#### 4.2.4 Mood Kamu Hari Ini 💖
**Tujuan:** Menyesuaikan outfit dengan suasana hati

**Pilihan:**
- **Energetic** → Warna cerah atau kontras
- **Calm** → Warna soft dan earth tone, potongan simple
- **Bold** → Pattern, warna strong, statement piece
- **Elegant** → Siluet clean, bahan jatuh, aksesoris minimalis
- **Minimalist** → Warna netral, potongan basic, detail minimal

**Manfaat:**
Fashion sering mengikuti mood, sehingga rekomendasi lebih personal.

#### 4.2.5 Jenis Pakaian Favorit 🧥
**Tujuan:** Memprioritaskan jenis outfit tertentu

**Pilihan:**
- **Atasan** → Fokus pada blouse, shirt, knit top, kaos graphic
- **Bawahan** → Jeans, wide pants, skirt sebagai fokus utama
- **Dress** → Dress sebagai key piece
- **Outer** → Jaket, blazer, cardigan sebagai statement
- **Set Outfit** → Set dengan warna/pattern senada
- **Hijab Look** → Layering ramah hijab, panjang pakaian sesuai

**Manfaat:**
Mempersempit hasil rekomendasi dan lebih personal.

#### 4.2.6 Warna Favorit Kamu 🎨
**Tujuan:** Memprioritaskan warna tertentu dalam rekomendasi

**Pilihan (Checkbox - bisa pilih lebih dari satu):**
- Navy
- Ruby
- Emerald
- Beige
- Charcoal
- Pastel

**Cara Kerja:**
Warna yang dipilih akan muncul di urutan teratas dalam rekomendasi warna. Sistem juga memberikan penjelasan tentang setiap warna.

**Manfaat:**
Filtering lebih presisi sesuai preferensi warna user.

#### 4.2.7 Tone Warna Outfit 🎭
**Tujuan:** Menentukan tone keseluruhan outfit

**Pilihan:**
- **Bold** → Warna kuat (merah, royal blue, emerald, hitam kontras)
- **Soft / Pastel** → Warna lembut (baby blue, blush, lilac)
- **Earthy** → Earth tone (coklat, olive, terracotta, beige)
- **Monochrome** → Satu keluarga warna dengan variasi shade
- **Vibrant** → Warna sangat cerah dan hidup

**Manfaat:**
Memberikan color palette yang konsisten sesuai tone yang diinginkan.

#### 4.2.8 Kategori Style 👥
**Tujuan:** Menyesuaikan outfit dengan gender/kategori

**Pilihan:**
- **Wanita** → Outfit fokus ke siluet dan detail feminin
- **Pria** → Potongan maskulin dan simple
- **Unisex** → Netral dan bisa dipakai siapa saja

**Manfaat:**
Hasil lebih tepat sasaran dan tidak menampilkan outfit yang tidak sesuai.

---

## 5. PANDUAN PENGGUNAAN

### 5.1 Cara Mengakses Website

1. Buka file `index.html` di browser (Chrome, Firefox, Safari, Edge)
2. Tidak perlu instalasi atau server - langsung bisa digunakan
3. Pastikan semua file dalam satu folder:
   - `index.html`
   - `rekomendasi.html`
   - `about.html`
   - `style.css`
   - `script.js`

### 5.2 Langkah-Langkah Menggunakan Fitur Rekomendasi

#### Step 1: Buka Halaman Rekomendasi
- Klik menu **"Rekomendasi"** di navigasi, atau
- Klik tombol **"Mulai Rekomendasi"** di halaman home

#### Step 2: Isi Form (Minimal)
**Field Wajib:**
1. **Warna Kulit** - Pilih dari dropdown
2. **Style Favorit** - Pilih dari dropdown
3. **Budget Maksimal** - Masukkan angka (contoh: 150000)

**Field Opsional (untuk hasil lebih personal):**
4. Bentuk Tubuh
5. Occasion / Acara
6. Cuaca / Suhu
7. Mood Kamu Hari Ini
8. Jenis Pakaian Favorit
9. Warna Favorit (bisa pilih lebih dari satu)
10. Tone Warna Outfit
11. Kategori Style

#### Step 3: Submit Form
- Klik tombol **"Tampilkan Rekomendasi"**
- Sistem akan memproses input dan menampilkan hasil

#### Step 4: Lihat Hasil Rekomendasi
Hasil akan menampilkan:
1. **Warna yang Cocok** - Badge warna dengan kode warna
2. **Item Pakaian** - Daftar item yang direkomendasikan
3. **Outfit Pilihan** - Kartu outfit dengan nama, deskripsi, dan harga
4. **Tips Styling** - Tips praktis untuk styling
5. **Catatan Khusus** - Penjelasan berdasarkan preferensi tambahan
6. **Rekomendasi Budget** - Kategori budget dan saran

#### Step 5: Coba Lagi (Opsional)
- Klik tombol **"Coba Lagi"** untuk reset form
- Ubah preferensi dan submit ulang

### 5.3 Tips Penggunaan

✅ **Isi Semua Field** - Semakin lengkap input, semakin personal hasilnya  
✅ **Coba Kombinasi Berbeda** - Eksplorasi berbagai kombinasi untuk hasil yang beragam  
✅ **Perhatikan Budget** - Sesuaikan budget dengan kebutuhan real  
✅ **Gunakan Fitur Tambahan** - Body shape, occasion, dan mood membuat hasil lebih relevan

---

## 6. SISTEM RULE-BASED AI

### 6.1 Konsep Rule-Based AI

Sistem ini menggunakan **Rule-Based Artificial Intelligence**, yaitu sistem yang bekerja berdasarkan aturan-aturan (rules) yang telah ditentukan sebelumnya. Setiap kombinasi input akan dicocokkan dengan rules yang ada untuk menghasilkan output.

### 6.2 Knowledge Base

Sistem memiliki **Knowledge Base** yang berisi aturan-aturan untuk:

#### 6.2.1 Rules Warna Kulit
```javascript
warnaKulit: {
    'putih': {
        warnaCocok: ['Navy', 'Pastel Pink', 'Mint Green', ...],
        warnaHindari: ['Putih Murni', 'Krem Terang']
    },
    'sawo-matang': { ... },
    ...
}
```

#### 6.2.2 Rules Style
```javascript
style: {
    'casual': {
        items: ['Kaos Polos', 'Denim Jacket', 'Sneakers', ...],
        tips: 'Gunakan kombinasi warna yang harmonis...'
    },
    ...
}
```

#### 6.2.3 Rules Budget
```javascript
budget: {
    rendah: { max: 200000, kategori: 'Budget Friendly', ... },
    sedang: { max: 500000, kategori: 'Mid Range', ... },
    ...
}
```

#### 6.2.4 Rules Tambahan
- Body Shape rules
- Occasion rules
- Weather rules
- Mood rules
- Preferred Clothing rules
- Tone rules
- Gender rules
- Color Preference rules

### 6.3 Proses Rule Processing

1. **Input Collection** - Mengumpulkan semua input dari form
2. **Rule Matching** - Mencocokkan input dengan rules di knowledge base
3. **Data Filtering** - Memfilter data berdasarkan rules yang cocok
4. **Result Generation** - Menggabungkan hasil dari berbagai rules
5. **Output Display** - Menampilkan hasil ke user

### 6.4 Advanced Rules (Kombinasi Khusus)

Sistem juga memiliki **Advanced Rules** yang mempertimbangkan kombinasi beberapa faktor:

**Contoh:**
- Jika `warnaKulit = sawo-matang` DAN `style = casual` → Tips khusus kombinasi navy + mustard
- Jika `style = formal` DAN `budget = rendah` → Filter item ke essential saja

### 6.5 Outfit Catalog

Sistem memiliki **Outfit Catalog** yang berisi outfit-outfit dengan atribut:
- Name (nama outfit)
- Description (deskripsi)
- Level (rendah/sedang/tinggi/unlimited)
- Price (harga)
- Gender (wanita/pria/unisex)
- Style (casual/formal/streetwear/elegant/bohemian)

**Filtering Logic:**
1. Filter berdasarkan style yang dipilih
2. Filter berdasarkan budget category
3. Filter berdasarkan gender (jika dipilih)
4. Ambil maksimal 3 outfit teratas

---

## 7. STRUKTUR FILE & KODE

### 7.1 Struktur File

```
fashion/
│
├── index.html          # Halaman Home
├── rekomendasi.html    # Halaman Rekomendasi
├── about.html          # Halaman About
├── style.css           # Styling CSS
├── script.js            # Logika JavaScript & AI Engine
└── MANUAL_BOOK.md      # Manual Book (file ini)
```

### 7.2 Penjelasan File

#### 7.2.1 `index.html`
- **Fungsi:** Halaman utama
- **Komponen:**
  - Navigation bar
  - Hero section dengan deskripsi
  - Section "Bagaimana Cara Kerjanya?"
  - Footer
- **Dependencies:** `style.css`, `script.js`

#### 7.2.2 `rekomendasi.html`
- **Fungsi:** Halaman form dan hasil rekomendasi
- **Komponen:**
  - Navigation bar
  - Form input (10+ field)
  - Section hasil rekomendasi
  - Footer
- **Dependencies:** `style.css`, `script.js`

#### 7.2.3 `about.html`
- **Fungsi:** Halaman informasi aplikasi
- **Komponen:**
  - Navigation bar
  - Deskripsi aplikasi
  - Teknologi yang digunakan
  - Fitur utama
  - Tujuan & manfaat
  - Informasi pembuat
  - Cara kerja sistem
  - Footer
- **Dependencies:** `style.css`, `script.js`

#### 7.2.4 `style.css`
- **Fungsi:** Styling untuk semua halaman
- **Sections:**
  - Global styles & reset
  - Navigation
  - Hero section
  - How it works section
  - Recommendation page (form & result)
  - About page
  - Footer
  - Responsive design (mobile, tablet, desktop)

#### 7.2.5 `script.js`
- **Fungsi:** Logika aplikasi dan AI engine
- **Sections:**
  - Knowledge Base (rules)
  - Outfit Catalog
  - Functions (generateRecommendation, displayRecommendation, dll)
  - Event Listeners
  - Animations

### 7.3 Struktur Kode JavaScript

#### 7.3.1 Knowledge Base
```javascript
const knowledgeBase = {
    warnaKulit: { ... },
    style: { ... },
    budget: { ... },
    bodyShape: { ... },
    occasion: { ... },
    weather: { ... },
    mood: { ... },
    preferredClothing: { ... },
    tone: { ... },
    gender: { ... },
    colorPreference: { ... }
};
```

#### 7.3.2 Outfit Catalog
```javascript
const outfitCatalog = {
    casual: [ ... ],
    formal: [ ... ],
    streetwear: [ ... ],
    elegant: [ ... ],
    bohemian: [ ... ]
};
```

#### 7.3.3 Main Function
```javascript
function generateRecommendation(
    warnaKulit, style, budget,
    bodyShape, occasion, weather, mood,
    preferredClothing, colorPreferences, tone, gender
) {
    // Rule processing logic
    // Return recommendations object
}
```

---

## 8. TROUBLESHOOTING

### 8.1 Masalah Umum

#### Problem: Form tidak bisa di-submit
**Solusi:**
- Pastikan field wajib (Warna Kulit, Style, Budget) sudah diisi
- Cek apakah ada error di browser console (F12)
- Pastikan file `script.js` ter-load dengan benar

#### Problem: Hasil rekomendasi tidak muncul
**Solusi:**
- Pastikan semua field wajib sudah diisi
- Cek browser console untuk error JavaScript
- Pastikan file `script.js` ada di folder yang sama

#### Problem: Tampilan tidak responsif di mobile
**Solusi:**
- Pastikan file `style.css` ter-load
- Cek viewport meta tag di HTML
- Clear cache browser

#### Problem: Warna tidak muncul dengan benar
**Solusi:**
- Pastikan JavaScript berjalan (tidak ada error)
- Cek fungsi `getColorCode()` di `script.js`
- Pastikan browser support CSS modern

### 8.2 Error Handling

Sistem memiliki validasi dasar:
- Form tidak bisa di-submit jika field wajib kosong
- Alert muncul jika ada field yang belum diisi
- Hasil kosong jika tidak ada outfit yang cocok

### 8.3 Browser Compatibility

**Supported Browsers:**
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (tidak direkomendasikan)

**Minimum Requirements:**
- JavaScript enabled
- CSS3 support
- Modern browser (2018+)

---

## 9. FAQ

### Q1: Apakah perlu koneksi internet?
**A:** Tidak perlu untuk penggunaan dasar. Namun, jika ingin menggunakan font Google Fonts, perlu koneksi internet saat pertama kali load.

### Q2: Apakah data saya disimpan?
**A:** Tidak, aplikasi ini tidak menyimpan data. Semua input hanya diproses di browser (client-side) dan tidak dikirim ke server.

### Q3: Bisakah saya menambahkan outfit sendiri?
**A:** Ya, edit file `script.js` bagian `outfitCatalog` dan tambahkan outfit baru sesuai format yang ada.

### Q4: Bagaimana cara menambahkan rules baru?
**A:** Edit file `script.js` bagian `knowledgeBase` dan tambahkan rules baru. Pastikan juga update fungsi `generateRecommendation()` untuk menggunakan rules baru.

### Q5: Apakah bisa digunakan offline?
**A:** Ya, setelah semua file di-download, aplikasi bisa digunakan offline sepenuhnya.

### Q6: Bagaimana cara deploy ke web?
**A:** Upload semua file ke web hosting (contoh: GitHub Pages, Netlify, Vercel) atau web server biasa. Tidak perlu backend atau database.

### Q7: Apakah ada limit untuk input budget?
**A:** Tidak ada limit maksimal. Sistem akan mengkategorikan sebagai "Luxury" jika budget > Rp 1.000.000.

### Q8: Mengapa outfit yang muncul tidak sesuai gender?
**A:** Pastikan:
1. Field "Kategori Style" sudah dipilih
2. Outfit catalog memiliki outfit dengan gender yang sesuai
3. Budget cukup untuk outfit yang tersedia

### Q9: Bagaimana cara reset semua input?
**A:** Klik tombol "Coba Lagi" di bagian hasil, atau refresh halaman.

### Q10: Apakah bisa digunakan untuk pria dan wanita?
**A:** Ya, sistem mendukung:
- Wanita
- Pria
- Unisex

Pilih sesuai kebutuhan di field "Kategori Style".

---

## 10. KESIMPULAN

### 10.1 Ringkasan Fitur

Smart Fashion Recommendation System adalah aplikasi web yang:
- ✅ Menggunakan Rule-Based AI untuk rekomendasi
- ✅ Memiliki 10+ fitur input untuk personalisasi
- ✅ Memberikan rekomendasi lengkap (warna, item, outfit, tips)
- ✅ Responsif di semua device
- ✅ Mudah digunakan tanpa instalasi

### 10.2 Kelebihan Sistem

1. **Comprehensive** - Banyak faktor yang dipertimbangkan
2. **User-Friendly** - Interface yang mudah dipahami
3. **Fast** - Proses instan tanpa loading
4. **Personal** - Rekomendasi disesuaikan dengan preferensi
5. **Professional** - Tampilan modern dan estetik

### 10.3 Pengembangan Selanjutnya

Ide untuk pengembangan:
- [ ] Menambahkan lebih banyak outfit ke catalog
- [ ] Menambahkan fitur save favorite outfit
- [ ] Menambahkan fitur share rekomendasi
- [ ] Integrasi dengan API cuaca real-time
- [ ] Menambahkan database outfit dari e-commerce
- [ ] Fitur login dan history rekomendasi

### 10.4 Kontak & Support

Untuk pertanyaan atau feedback:
- Lihat halaman **About** di website
- Periksa bagian **Troubleshooting** di manual ini
- Cek **FAQ** untuk pertanyaan umum

---

## 📝 CATATAN PENTING

1. **Backup File** - Selalu backup file sebelum melakukan modifikasi
2. **Test di Browser Berbeda** - Pastikan aplikasi bekerja di berbagai browser
3. **Update Knowledge Base** - Perluas rules untuk hasil yang lebih baik
4. **Responsive Design** - Test di berbagai ukuran layar

---

**© 2024 Smart Fashion Recommendation System**  
**Dibuat dengan ❤️ untuk UAS Sistem Cerdas**

---
