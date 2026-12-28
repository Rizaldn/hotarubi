# BACKGROUND-GUIDE — Studio Latar 3D *Hotarubi no Mori e* (2.5D)

Panduan resmi setelan latar 3D, suasana, pencahayaan, dan karakter yang telah disetujui untuk proyek animasi 2.5D *Hotarubi no Mori e* (Three.js + React Three Fiber + Remotion).

---

## 1. Tiga Set Latar 3D yang Disetujui (`src/engine/kits/hotarubi/`)

Semua set berbagi material prosedural dari `useHotarubiMats()` (`tex.ts`) dan sistem angin deterministik `wind(f, x, z)` (`life.tsx`) sehingga setiap frame 100% deterministik saat dirender ulang.

| Set | Komponen | File | Versi Disetujui | Kegunaan Adegan |
|---|---|---|---|---|
| **Set 1 — Gerbang Torii & Jalan Hutan Roh** | `SpiritForestWorld` | `src/engine/kits/hotarubi/world.tsx` + `life.tsx` | **v3** (`build/bg_studio/v3/`) | Masuk hutan, perpisahan tepi hutan, koridor lentera, transisi musim, ending |
| **Set 2 — Jalan Festival Para Roh** | `SpiritFestivalWorld` | `src/engine/kits/hotarubi/festival.tsx` + `detail.tsx` | **v3** (`build/bg_sets/v3/`) | Ep 1 Sc 07 (cliffhanger), Ep 2 Sc 01–03 (festival, kencan, anak kecil tersandung) |
| **Set 3 — Padang Rumput & Pohon Raksasa** | `ForestMeadowWorld` | `src/engine/kits/hotarubi/meadow.tsx` + `detail.tsx` | **v3** (`build/bg_sets/v3/`) | Ep 1 Sc 02–05 (Gin muncul, bermain, tumbuh besar), Ep 2 Sc 05–06 (pelukan terakhir & Gin menghilang) |

### Lapisan Kedalaman & Hidup (Active di Semua Set)
- **Foreground**: rumpun rumput 3D instanced (`Grass` / `MeadowGrass` / rumput tepi), bunga liar bertangkai, batu alam berlumut (`mossBoulderTex`), pakis bergoyang (`Sway`), ranting kanopi di sudut atas frame, bangku merah & konfeti (Set 2).
- **Midground**: jalan setapak batu pipih (*tobi-ishi*) & tangga batu yang dibiarkan bersih dari rumput agar kaki karakter selalu terbaca, Gerbang Torii + tali *shimenawa* & *shide* berkibar, 8 kios *yatai* berhuruf Jepang + tirai *noren* + tong sake + uap makanan (Set 2), Pohon Raksasa berakar kokoh tempat bersandar (Set 3).
- **Background**: cincin/dinding pohon cedar berlapis, menara lentera bertingkat *yagura* lengkap dengan dek & pagar merah (Set 2), bukit berkabut penutup cakrawala, awan bergerak + bulan purnama (`Sky`), kabut tanah tipis (`Mist`), daun gugur (`FallingLeaves`), kupu-kupu siang (Set 3), dan kunang-kunang (`Fireflies`).

---

## 2. Preset Suasana (Moods) yang Disetujui

Didefinisikan di `src/engine/kits/hotarubi/moods.ts` via `hotarubiMoodKey(at, atmosphere, blend?)`.
Semua preset memakai tinted toon ramp (`LOOK_RAMP`), shadow map 2048, N8AO, bloom lembut, ink outline tipis, dan **`wet: 0`** agar tanah hutan kering alami (tidak memantul seperti air).

| Atmosphere | Karakter Pencahayaan & Kabut | Catatan Pakai |
|---|---|---|
| **`day`** (Siang Musim Panas) | Matahari hangat (`#fff2cf`, `sunI: 3.3`, `sunEl: 34°`), fill langit biru (`#7aa8ee`), kabut segar tipis (`#c2dcd0`, `fogD: 0.015`), debu cahaya (`dust: 0.7`), berkas sinar (`rays: 0.45`) | Set 1 (siang), Set 3 (montase bermain musim panas) |
| **`golden`** (Sore / Senja) | Matahari rendah keemasan (`#ffbe70`, `sunI: 3.4`, `sunEl: 17°`), fill biru-ungu (`#6274cf`), kabut emas (`#d9ba86`, `fogD: 0.021`), piringan matahari & rays (`0.85`), lentera batu mulai menyala | Set 1 (perpisahan & berjalan bersama), Set 3 (tumbuh besar / sore) |
| **`night-gloomy`** (Malam Suram) | Cahaya bulan biru dingin (`#88a6f2`, `sunI: 1.15`, `sunEl: 42°`), rim light dingin (`#8ccdff`, `rimI: 0.48`), kabut biru gelap (`#1d325a`, `fogD: 0.028`), langit berbintang + bulan purnama, kunang-kunang terang (`1.25–1.3`) | Set 1 & Set 3 (kilas balik, Gin menghilang, ending sunyi) |
| **`festival`** (Malam Festival) | Langit malam indigo berbintang + hutan dingin berkabut (`#262e62`), kontras kuat dengan lampu *practicals* hangat (`#ff9a42` / `stallLit` 4 point lights di depan kios, `bloomI: 1.50`) & pendaran `Glow` di lentera dan menara *yagura* | Set 1 (koridor festival) & Set 2 (Jalan Festival Para Roh) |

> **Tip untuk Set 2 (Festival)**: Gunakan helper `stallLit(at)` (seperti di `src/videos/bg_sets/look.ts`) yang menaruh 4 point light hangat (`#ffae5a`, `i: 7`, `dist: 10`) di depan kios-kios utama agar bagian konter & karakter di jalan festival mendapat cahaya hangat alami.

---

## 3. Setelan Framing Kamera yang Disetujui

Resolusi produksi:
- **Draft / Preview / Uji Kamera**: `Preview` = `540 × 960` @ `30 fps` (cepat & ringan).
- **Final HD**: `Video` = `1080 × 1920` @ `30 fps`.
- **Gerak kamera lorong panjang (> 4 m)**: gunakan `move: 'dolly'` (interpolasi lurus `PA.lerp(PB, e)`) alih-alih `move: 'push'`/`'glide'` agar tidak terjadi ayunan *pull-back* van Wijk–Nuij di tengah perjalanan.

### Koordinat Anchor Kamera Teruji
- **Set 1 (`SpiritForestWorld`)**:
  - Wide Torii: anchor `[0, 2.25, 0.2]` (`[1.65, 2.15, 1.3]`), `MS`, `az: 3`, `el: 2`, `fov: 52`.
  - Medium Koridor Lentera: anchor `[0, 1.85, -10.8]` (`[1.45, 1.85, 1.5]`), `MS`, `az: 2`, `el: 2`, `fov: 48`.
  - Close-up Lentera Batu: anchor `[-1.65, 1.05, -6.2]` (`[0.68, 0.72, 0.65]`), `CU`, `az: 24`, `el: 5`, `fov: 38`.
- **Set 2 (`SpiritFestivalWorld`)**:
  - Wide Jalan Festival: anchor `[0, 2.8, -8.5]` (`[1.7, 2.2, 1.2]`), `MS`, `az: 0`, `el: 2`, `fov: 58` (kamera selalu di koridor tengah `|x| < 2.2` agar tidak menembus belakang kios).
  - Medium Kios & *Nobori*: anchor `[-0.8, 2.0, -14.5]` (`[1.6, 1.8, 1.2]`), `MS`, `az: 14`, `el: 2`, `fov: 50`.
  - Close-up Kios Topeng (`お面や`): anchor `[-3.8, 1.75, -14.0]` (`[0.95, 0.95, 0.95]`), `CU`, `az: 62`, `el: 4`, `fov: 42`.
- **Set 3 (`ForestMeadowWorld`)**:
  - Wide Padang Rumput: anchor `[0.5, 3.0, -3.4]` (`[2.2, 2.6, 1.6]`), `MS`, `az: -6`, `el: 3`, `fov: 54`.
  - Medium Kaki Pohon Raksasa: anchor `[0.5, 1.65, -3.2]` (`[1.6, 1.6, 1.4]`), `MS`, `az: -16`, `el: 3`, `fov: 44`.
  - Close-up Akar & Bunga: anchor `[0.2, 0.95, -2.5]` (`[0.8, 0.85, 0.75]`), `CU`, `az: -22`, `el: 4`, `fov: 40`.

---

## 4. Empat Karakter yang Disetujui (`src/engine/chars/charparts.ts`)

Model sheet v2 tersimpan di `build/castsheet/v2/ALL.png`:
- **`gin`** (`scale: 1.00`): rambut perak *spiky* (bergerigi di depan/samping/belakang), topeng rubah putih (`foxmask`), kemeja terbuka + kaos merah bata (`openshirt`), prop `cloth`.
- **`hotaru`** (`scale: 0.68`, `headK: 1.10`): rambut cokelat *jaggedBob* berlapis, gaun musim panas biru-mint muda (`dress`).
- **`hotaru_remaja`** (`scale: 0.90`): rambut cokelat *jaggedBob* + jepit merah (`hairpin`), yukata pink sakura + obi marun + pita belakang (`yukata`), prop `fan`.
- **`anak_kecil`** (`scale: 0.64`, `headK: 1.12`): rambut cokelat tua acak (`kid`), kaos hijau-kuning pastel + celana pendek gelap (`tshirt`).

---

## 5. Perintah Render (Windows PowerShell)

```powershell
# Render still versi baru (Set 1 / Set 2+3) — ganti vN agar tidak menimpa
node work/render_bg_stills.mjs v4
node work/render_bg_sets.mjs v4

# Render video uji gerak kamera 5 detik (Preview 540x960)
$env:VIDEO="bg_camtest"; npx remotion render src/index.ts Preview out/camtest_v1.mp4 --gl=angle --timeout=120000 --concurrency=2

# Render HD final (1080x1920) — gunakan hanya saat sudah final
$env:VIDEO="<id_video>"; npx remotion render src/index.ts Video out/<id_video>_hd.mp4 --gl=angle --timeout=120000 --concurrency=2
```
