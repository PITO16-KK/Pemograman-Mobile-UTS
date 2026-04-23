# 📱 BicaraKu — Panduan Lengkap
## Dari Development → Testing → Rilis ke Play Store

---

## 🗂️ Struktur Folder

```
bicaraku/
├── src/
│   ├── app/
│   │   ├── home/               → Halaman Utama
│   │   ├── bicara/             → Aku Mau Bicara (AAC)
│   │   ├── perasaan/           → Perasaanku
│   │   ├── main-belajar/       → Main & Belajar (4 mini games)
│   │   ├── jadwalku/           → Jadwal Harian
│   │   └── shared/             → Komponen & Service bersama
│   ├── assets/
│   │   └── logo.svg            → Logo BicaraKu
│   ├── theme/
│   │   └── variables.css       → Tema warna pastel
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   └── manifest.webmanifest
├── package.json
├── angular.json
├── capacitor.config.ts
├── ionic.config.json
└── tsconfig.json
```

---

## 🚀 FASE 1 — Setup Lingkungan Development

### 1.1 Prasyarat (Install dulu)

```bash
# 1. Node.js LTS (versi 18 atau 20)
# Download dari: https://nodejs.org/

# Cek versi
node --version   # harus >= 18
npm --version    # harus >= 9

# 2. Install Ionic CLI global
npm install -g @ionic/cli

# 3. Install Angular CLI global
npm install -g @angular/cli

# 4. Install Capacitor CLI global
npm install -g @capacitor/cli

# 5. Java JDK 17 (untuk build Android)
# Download dari: https://adoptium.net/
# Setelah install, set JAVA_HOME:
# Windows: tambahkan ke Environment Variables
# Mac/Linux: export JAVA_HOME=/path/to/jdk

# 6. Android Studio
# Download dari: https://developer.android.com/studio
# Setelah install, buka Android Studio:
# → SDK Manager → Install Android SDK 33+
# → Tambah ke PATH: platform-tools, emulator
```

### 1.2 Install Dependensi Project

```bash
# Masuk ke folder project
cd bicaraku

# Install semua package
npm install

# Jika ada error peer dependency, gunakan:
npm install --legacy-peer-deps
```

---

## 🧪 FASE 2 — Testing di Browser

### 2.1 Jalankan di Browser (Paling Cepat)

```bash
# Dari folder bicaraku/
ionic serve

# Atau:
ng serve

# Buka browser: http://localhost:8100
# Gunakan DevTools → Toggle Device Toolbar (Ctrl+Shift+M)
# Pilih ukuran layar smartphone (misal: 390x844)
```

### 2.2 Menjalankan Unit Test

```bash
# Jalankan semua unit test
ng test

# Jalankan dengan coverage report
ng test --code-coverage

# Lihat hasil di: coverage/bicaraku/index.html

# Test file yang ada:
# - src/app/shared/speech.service.spec.ts
# - src/app/home/home.page.spec.ts
# - src/app/bicara/bicara.page.spec.ts
# - src/app/perasaan/perasaan.page.spec.ts
# - src/app/main-belajar/main-belajar.page.spec.ts
# - src/app/jadwalku/jadwalku.page.spec.ts
```

### 2.3 Checklist Testing Manual di Browser

Buka browser, lakukan pengujian berikut:

**Halaman Home:**
- [ ] Semua 6 tombol tampil dengan warna berbeda
- [ ] Klik tombol → muncul suara (text-to-speech)
- [ ] Animasi bounce saat klik
- [ ] Navigasi ke halaman yang benar

**Halaman Bicara:**
- [ ] Tombol MAU dan TIDAK MAU tampil besar
- [ ] Klik MAU → tampil kategori
- [ ] Klik kategori → tampil item
- [ ] Klik item → kalimat terbentuk di atas
- [ ] Tombol 🔊 Putar Suara berfungsi
- [ ] Tombol ⬅️ kembali ke step sebelumnya
- [ ] Tombol ✖ reset kalimat

**Halaman Perasaan:**
- [ ] 6 emoji emosi tampil besar
- [ ] Klik emosi → suara berbunyi
- [ ] Tips muncul setelah pilih emosi
- [ ] Klik tips → suara berbunyi

**Halaman Main & Belajar:**
- [ ] 4 game tampil di menu
- [ ] Cocokkan Warna: pilih warna → skor naik jika benar
- [ ] Tebak Gambar: pilih jawaban → feedback tampil
- [ ] Memory Card: flip 2 kartu sama → matched
- [ ] Drag & Drop: tap item → tap slot → item terpasang

**Halaman Jadwalku:**
- [ ] Timeline jadwal tampil vertikal
- [ ] Klik item → centang/hapus centang
- [ ] Tombol 🔊 berbunyi
- [ ] Tambah kegiatan baru
- [ ] Reset semua berfungsi

---

## 📱 FASE 3 — Build ke Android

### 3.1 Build Web App

```bash
# Build production
ionic build --prod

# Atau:
ng build --configuration=production

# Hasil build ada di folder: www/
```

### 3.2 Tambahkan Platform Android

```bash
# Tambah Android (hanya perlu sekali)
npx cap add android

# Sync kode web ke Android
npx cap sync android

# Atau jika sudah ada platform:
npx cap copy android
npx cap sync android
```

### 3.3 Buka di Android Studio

```bash
npx cap open android
```

Android Studio akan terbuka. Tunggu Gradle sync selesai (bisa 5-10 menit pertama kali).

### 3.4 Konfigurasi App di Android Studio

Buka file `android/app/src/main/res/values/strings.xml`:
```xml
<resources>
    <string name="app_name">BicaraKu</string>
    <string name="title_activity_main">BicaraKu</string>
    <string name="package_name">com.bicaraku.app</string>
    <string name="custom_url_scheme">com.bicaraku.app</string>
</resources>
```

---

## 📱 FASE 4 — Testing di Device/Emulator

### 4.1 Test di Emulator Android

Di Android Studio:
1. Buka **AVD Manager** (Tools → Device Manager)
2. Klik **Create Device**
3. Pilih: Pixel 4 → Android 13 (API 33)
4. Klik **Run** (tombol ▶ hijau)

### 4.2 Test di HP Fisik (Lebih Akurat)

```bash
# 1. Aktifkan Developer Mode di HP:
#    Buka Settings → About Phone → ketuk Build Number 7x

# 2. Aktifkan USB Debugging:
#    Settings → Developer Options → USB Debugging: ON

# 3. Hubungkan HP ke PC via USB

# 4. Cek HP terdeteksi
adb devices
# Harus muncul device ID, bukan "offline"

# 5. Run langsung dari terminal
ionic capacitor run android --device

# Atau dari Android Studio: pilih device → tekan ▶
```

### 4.3 Testing TTS (Text-to-Speech) di Android

TTS bekerja via Web Speech API (browser) di mode serve,
dan via native Android TTS saat di device. Pastikan:

1. Buka Settings HP → Accessibility → Text-to-Speech
2. Set: Google Text-to-Speech Engine
3. Download bahasa Indonesia jika belum ada
4. Test di BicaraKu: semua suara harus terdengar

### 4.4 Live Reload di Device (Development)

```bash
# Koneksi HP dan PC harus di WiFi yang sama
ionic capacitor run android --livereload --external

# Atau gunakan IP lokal:
ionic serve --external
# Lalu buka URL yang muncul di browser HP
```

---

## 🐛 FASE 5 — Debugging

### 5.1 Debug via Chrome DevTools

```bash
# Saat app berjalan di emulator/device, buka Chrome:
chrome://inspect/#devices

# Klik "inspect" di bawah nama app
# DevTools akan terbuka — sama seperti debug web biasa
```

### 5.2 Log Android

```bash
# Lihat log lengkap
adb logcat

# Filter log BicaraKu saja
adb logcat -s Capacitor
```

### 5.3 Error Umum & Solusi

| Error | Solusi |
|-------|--------|
| `JAVA_HOME not set` | Set JAVA_HOME ke folder JDK |
| `SDK not found` | Buka Android Studio → SDK Manager → install API 33 |
| `Gradle build failed` | `cd android && ./gradlew clean`, lalu sync ulang |
| `adb: no devices` | Cek USB Debugging aktif, ganti kabel USB |
| `TTS tidak berbunyi` | Cek volume, pastikan bahasa Indonesia terinstall |
| `npm install error` | Gunakan flag `--legacy-peer-deps` |

---

## 🏪 FASE 6 — Persiapan Rilis ke Play Store

### 6.1 Buat Keystore (Tanda Tangan App)

> ⚠️ **PENTING**: Simpan file keystore dengan aman! Jika hilang, kamu tidak bisa update app.

```bash
# Generate keystore (lakukan sekali saja)
keytool -genkey -v \
  -keystore bicaraku-release.keystore \
  -alias bicaraku \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# Isi pertanyaan:
# Password keystore: (buat password kuat)
# Nama: (nama kamu)
# Organisasi: (opsional)
# Kota, Negara: Jakarta, ID

# SIMPAN file bicaraku-release.keystore di tempat aman!
# JANGAN masukkan ke git!
```

### 6.2 Konfigurasi Signing di Android Studio

Buka `android/app/build.gradle`, tambahkan:

```groovy
android {
    ...
    signingConfigs {
        release {
            storeFile file('../../bicaraku-release.keystore')
            storePassword 'PASSWORD_KAMU'
            keyAlias 'bicaraku'
            keyPassword 'PASSWORD_KAMU'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

### 6.3 Set App Version

Buka `android/app/build.gradle`:
```groovy
defaultConfig {
    applicationId "com.bicaraku.app"
    minSdkVersion 22
    targetSdkVersion 33
    versionCode 1        // Naikkan tiap update (integer)
    versionName "1.0.0"  // Versi yang tampil ke user
}
```

### 6.4 Build Release APK / AAB

```bash
# Di Android Studio:
# Build → Generate Signed Bundle / APK
# Pilih: Android App Bundle (AAB) ← disarankan untuk Play Store
# Isi keystore path & password
# Build Type: release
# Klik Finish

# File AAB ada di:
# android/app/release/app-release.aab

# Atau via command line:
cd android
./gradlew bundleRelease
# File ada di: android/app/build/outputs/bundle/release/app-release.aab
```

### 6.5 Buat Ikon App

Buat ikon dengan ukuran berikut (simpan di `android/app/src/main/res/`):
```
mipmap-mdpi/ic_launcher.png       → 48x48
mipmap-hdpi/ic_launcher.png       → 72x72
mipmap-xhdpi/ic_launcher.png      → 96x96
mipmap-xxhdpi/ic_launcher.png     → 144x144
mipmap-xxxhdpi/ic_launcher.png    → 192x192
```

Atau gunakan Ionic Resources:
```bash
# Taruh logo 1024x1024 px di resources/icon.png
npm install -g cordova-res
cordova-res android --skip-config --copy
```

---

## 🏪 FASE 7 — Upload ke Google Play Store

### 7.1 Buat Akun Google Play Console

1. Buka: https://play.google.com/console
2. Daftar sebagai developer
3. Bayar biaya registrasi: **$25 (sekali seumur hidup)**
4. Isi informasi profil developer

### 7.2 Buat App Baru di Play Console

1. Klik **Create app**
2. Isi:
   - **App name**: BicaraKu
   - **Default language**: Indonesian
   - **App or game**: App
   - **Free or paid**: Free
3. Klik **Create app**

### 7.3 Isi Informasi App (Store Listing)

Di menu **Store presence → Main store listing**:

**Deskripsi Singkat (80 karakter):**
```
Aplikasi komunikasi untuk anak disabilitas dengan gambar & suara
```

**Deskripsi Lengkap (4000 karakter maks):**
```
BicaraKu adalah aplikasi komunikasi AAC (Augmentative and Alternative Communication) 
yang dirancang khusus untuk anak-anak dengan disabilitas, termasuk anak dengan ASD 
(Autism Spectrum Disorder), gangguan bicara, dan kebutuhan khusus lainnya.

Fitur Utama:
🗣️ Aku Mau Bicara — Bantu anak mengekspresikan kebutuhan dengan gambar dan suara
😊 Perasaanku — Kenali dan ekspresikan emosi dengan cara yang menyenangkan
🎮 Main & Belajar — 4 mini game edukatif (Cocokkan Warna, Tebak Gambar, Memory, Drag & Drop)
📅 Jadwalku — Visual schedule untuk rutinitas harian

Dirancang dengan prinsip:
• Tombol besar, mudah diklik
• Warna pastel yang menenangkan
• Text-to-speech dalam Bahasa Indonesia
• Minim tulisan, banyak gambar
• Satu layar satu aktivitas
```

**Screenshots** (wajib, minimal 2):
- Ambil screenshot dari emulator/device
- Ukuran: minimal 1080 x 1920 px

**Ikon**: 512x512 px PNG

**Feature Graphic**: 1024x500 px JPG/PNG

### 7.4 Pengaturan App Content

Di **Policy → App content**:

1. **Privacy Policy** — Wajib ada URL. Buat halaman sederhana atau gunakan:
   ```
   https://sites.google.com/view/bicaraku-privacy
   ```
   Isi privacy policy minimal:
   - App tidak mengumpulkan data pribadi
   - Tidak ada iklan
   - TTS diproses lokal di device

2. **Target Audience** — Pilih: **Children** (karena untuk anak)
   ⚠️ Ini akan aktifkan kebijakan ketat Google untuk app anak-anak

3. **Data Safety**:
   - Data collected: None
   - Data shared: None
   - Security practices: Data encrypted in transit

### 7.5 Upload AAB ke Play Console

1. Buka **Testing → Internal testing** (untuk test dulu)
2. Klik **Create new release**
3. Upload file `app-release.aab`
4. Isi **Release notes**:
   ```
   Versi 1.0.0 - Peluncuran perdana BicaraKu
   • Fitur Aku Mau Bicara dengan 6 kategori
   • Fitur Perasaanku dengan 6 emosi
   • 4 mini games edukatif
   • Jadwal visual harian
   ```
5. Klik **Save → Review release → Start rollout**

### 7.6 Internal Testing → Closed → Open → Production

```
Internal Testing (segera tersedia)
    ↓ (1-2 hari testing)
Closed Testing / Alpha (undang tester)
    ↓ (1-2 minggu)
Open Testing / Beta (siapa saja bisa join)
    ↓ (1-2 minggu)
Production (rilis ke publik)
```

Untuk naik ke Production:
1. Di **Release → Production → Create new release**
2. Google akan mereview app (biasanya 3-7 hari untuk app anak)
3. Setelah approved, app live di Play Store!

---

## 🔄 FASE 8 — Update App Setelah Rilis

```bash
# 1. Buat perubahan kode

# 2. Naikkan versionCode di build.gradle (misal: 1 → 2)

# 3. Build ulang
ionic build --prod
npx cap sync android
cd android
./gradlew bundleRelease

# 4. Upload AAB baru ke Play Console
# 5. Submit untuk review
```

---

## 📋 Checklist Sebelum Submit ke Play Store

### Technical
- [ ] versionCode sudah dinaikkan
- [ ] App berjalan lanpa crash di Android 8+ (API 26+)
- [ ] TTS berfungsi di device fisik
- [ ] Semua halaman bisa diakses
- [ ] Back button Android berfungsi
- [ ] App tidak freeze saat rotasi layar
- [ ] Unit test semua pass: `ng test --watch=false`

### Play Store
- [ ] Icon 512x512 sudah diupload
- [ ] Minimal 2 screenshot sudah diupload
- [ ] Deskripsi sudah diisi (Indonesia)
- [ ] Privacy policy URL aktif
- [ ] Data safety form sudah diisi
- [ ] Target audience sudah dipilih (Children)
- [ ] Content rating questionnaire sudah diisi

---

## 🛠️ Tips Pengembangan Lebih Lanjut

### Menambah Gambar/Ikon

Taruh file gambar di `src/assets/images/`:
```
src/assets/images/
├── food/
│   ├── nasi.png
│   ├── roti.png
│   └── susu.png
└── people/
    ├── ibu.png
    └── ayah.png
```

Gunakan di template:
```html
<img src="assets/images/food/nasi.png" alt="Nasi" />
```

### Menambah Suara Custom

Taruh file audio di `src/assets/audio/`:
```html
<!-- Di TypeScript -->
const audio = new Audio('assets/audio/aku-mau-makan.mp3');
audio.play();
```

### Menambah Bahasa / Daerah

Di `speech.service.ts`, ganti lang:
```typescript
utt.lang = 'jv-ID'; // Jawa
utt.lang = 'su-ID'; // Sunda
```

---

## 📞 Bantuan & Referensi

| Resource | Link |
|----------|------|
| Ionic Docs | https://ionicframework.com/docs |
| Capacitor Docs | https://capacitorjs.com/docs |
| Angular Docs | https://angular.io/docs |
| Play Console Help | https://support.google.com/googleplay/android-developer |
| Web Speech API | https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis |
| AAC Resources | https://www.assistiveware.com/learn-aac |

---

*BicaraKu — Setiap anak berhak untuk didengar* 🐸💙
