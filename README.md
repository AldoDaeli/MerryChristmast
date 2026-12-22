# Natal 2027 – bola salju 3D

Halaman ucapan Natal statis: bola salju 3D, masuk ke dalam pondok, kartu ucapan, dan kotak musik.
Tidak perlu build. Cukup HTML, CSS, dan JavaScript.

## Struktur

```
index.html            halaman utama
css/style.css         semua gaya tampilan
js/main.js            semua logika 3D, audio, dan interaksi (pakai three.js r147 dari CDN)
favicon.ico           favicon (16–64 px)
icons/                logo, favicon PNG, ikon Apple, ikon Android
site.webmanifest      info ikon untuk HP (Tambah ke layar utama)
vercel.json           pengaturan cache untuk Vercel
```

## Coba di komputer

Buka lewat server lokal (bukan klik dua kali), misalnya:

```
npx serve .
```

lalu buka alamat yang muncul (biasanya http://localhost:3000).

## Deploy ke Vercel

**Cara 1 – lewat GitHub (disarankan)**
1. Buat repo baru di GitHub, upload semua isi folder ini.
2. Masuk ke vercel.com → **Add New → Project** → pilih repo tadi.
3. Framework Preset: **Other**. Build Command: kosongkan. Output Directory: kosongkan (root).
4. Klik **Deploy**. Setiap push ke GitHub akan otomatis ter-deploy ulang.

**Cara 2 – lewat terminal**
```
npm i -g vercel
vercel          # deploy pratinjau, jawab pertanyaannya (pilih folder ini)
vercel --prod   # deploy ke alamat utama
```

## Ganti isi kartu

Di `js/main.js`, cari `const card=()=>` lalu ubah `to`, `from`, dan `msg`.

## Tambah lagu kotak musik

Di `js/main.js`, tambah objek baru di array `SONGS` dengan format nada `Nada:durasi`
(contoh `E5:1 G5:.5`). Silinder baru otomatis muncul di rak.

## Setelah dapat domain Vercel

Ganti `content="/icons/icon-512.png"` pada tag `og:image` di `index.html` menjadi alamat lengkap,
misalnya `https://nama-proyekmu.vercel.app/icons/icon-512.png`, supaya gambar pratinjau muncul
saat link dibagikan di WhatsApp atau media sosial.
