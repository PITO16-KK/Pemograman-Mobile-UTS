# Pemograman-Mobile-UTS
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
