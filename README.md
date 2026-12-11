# CewekAnime Live2D Studio

Studio Live2D di browser dengan karakter **CewekAnime** (28 part, layer Nano Banana 3): face tracking
lokal ARKit 52 / MediaPipe, lip-sync mikrofon, physics rambut, ekspresi, dan
vokal A-I-U-E-O. Video kamera diproses 100% lokal di perangkat, tidak dikirim
ke server.

**Live demo:** https://kimikuid.github.io/langcore-cewekanime/

## Asal-usul & lisensi

Repo ini adalah modifikasi dari
[Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)
(engine WebGL2 zero-SDK, Physics3, face tracking lokal). Kode sumber berlisensi
**GNU AGPL-3.0** (lihat `LICENSE`); sesuai lisensi itu, source versi modifikasi
ini tersedia publik di repo ini.

Perbedaan dari upstream:

- Karakter bawaan LangCore & Dafeiyu dilepas (aset gambarnya CC BY-NC-ND 4.0,
  tidak ikut didistribusikan di sini).
- Karakter CewekAnime ditambahkan sebagai satu-satunya karakter
  (`src/characters/cewekanime/`, part PNG di `assets-b64/`).
- Deploy ke GitHub Pages lewat GitHub Actions (`.github/workflows/deploy.yml`)
  menggantikan deploy Cloudflare Workers upstream.
- Aset biner (part karakter, ikon, bgm) disimpan sebagai teks base64 di
  `assets-b64/` dan di-decode saat build (`scripts/decode-assets.mjs`).
- Runtime MediaPipe tidak disimpan di repo: wasm disalin dari paket npm
  `@mediapipe/tasks-vision` dan model `face_landmarker.task` diunduh dari
  penyimpanan model resmi Google saat build (`scripts/fetch-mediapipe.mjs`).
  Aset MediaPipe berlisensi Apache-2.0.

## Menjalankan lokal

```bash
npm ci --ignore-scripts
npm run prepare:assets   # decode aset + ambil runtime MediaPipe
npm run dev              # http://localhost:5173
```

Build produksi:

```bash
npm run prepare:assets
npm run build            # hasil di dist/, base './' jadi aman di subpath
```

Face tracking butuh konteks aman (HTTPS atau localhost) untuk izin kamera.
