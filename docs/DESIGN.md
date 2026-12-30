# DESIGN.md — LinguaDeck

Sistem visual **"kartu belajar"**: kertas hangat, tinta gelap, serif editorial,
dan satu aksen warna per bahasa. Mengikuti aturan di `docs/anti-ai-slop.md`.

## Konsep

LinguaDeck terasa seperti meja belajar berisi tumpukan index card: kartu bahasa
di katalog sedikit miring dan bertingkat seperti kartu fisik, kartu flashcard
punya bayangan offset keras, dan tombol "turun" 2px saat ditekan. Latar kertas
memakai garis tipis ala buku tulis, bukan blob atau gradient dekoratif.

Logo: `images/logo_image.png` dipakai di header semua halaman (dibingkai seperti
stempel kartu) dan sebagai favicon.

## Token (`:root` di `styles/styles.css`)

| Peran | Token | Nilai |
|---|---|---|
| Kertas | `--paper` / `--paper-deep` | `#f3ecdd` / `#e8dec8` |
| Kartu | `--card` | `#fffdf7` |
| Tinta | `--ink` / `--ink-soft` / `--ink-faint` | `#241f19` / `#5b5144` / `#877b69` |
| Garis | `--rule` / `--rule-strong` | `#d8ccb5` / `#b5a78c` |
| Jawaban benar | `--ok` / `--ok-bg` | `#2c6647` / `#e6f0e8` |
| Jawaban salah | `--err` / `--err-bg` | `#a8362a` / `#f6e4df` |
| Aksen Inggris | `--accent-english` | `#2f4a6d` (biru Oxford) |
| Aksen Jepang | `--accent-japanese` | `#b8402c` (vermilion) |
| Aksen Korea | `--accent-korean` | `#1f6659` (hijau pinus) |

Tipografi:
- Display (`--font-display`): **Fraunces** (serif), fallback CJK **Noto Serif JP / KR**.
  Semua `h1`/`h2` dan kata di flashcard memakai token ini.
- Body (`--font-body`): **Karla** (humanist sans), fallback sistem CJK.
- Meta (`--font-mono`): **IBM Plex Mono** untuk nomor kartu, eyebrow, `kbd`, streak.

## Kepatuhan terhadap `anti-ai-slop.md`

- Tidak ada indigo default Tailwind (`#6366f1`, `#4f46e5`, dst.); Tailwind CDN
  dihapus, seluruh gaya memakai CSS custom bertoken.
- Tanpa gradient hero dua-stop dan tanpa blob/wave dekoratif.
- Ikon mode adalah SVG monoline stroke `1.7` dengan `currentColor`; tanpa emoji.
- Kartu memakai radius `6px` + border penuh `1px`; tidak ada colored left-border.
- `var(--accent)` tampil maksimal 2 elemen per layar: badge bahasa + isi progress
  bar (atau badge tiap kartu di katalog).
- Semua section punya `data-od-id`; semua nilai hex hanya ada di `:root`.
- Angka di kartu ("0/8 dikuasai", "3 flashcard · 3 isi kosong") berasal dari data
  nyata, bukan metrik karangan.

## Struktur konten

- Semua materi pelajaran ada di `scripts/lessons.js` (`LESSONS.<bahasa>`), terpisah
  dari mesin di `scripts/engine.js`. Setiap item punya `id` unik (kunci progres di
  `localStorage`) dan `topic` yang tampil di eyebrow kartu.
- `LANG_CATALOG` di `engine.js` menyimpan urutan & metadata bahasa. Katalog index
  menghitung jumlah item dan deskripsi otomatis dari `LESSONS`, jadi konten baru
  langsung tercermin di beranda tanpa mengubah HTML.
- Isi saat ini per bahasa: 10 flashcard, 8 isi kosong, 5 rangkai kalimat
  (23 item per bahasa, 69 item total).
- Kartu mode menampilkan progres nyata per mode (`x/y dikuasai`), dihitung dari id
  item yang sudah dikuasai.

## Mikro-interaksi & detail

- Tombol, opsi, chip, dan kartu "turun" 2px dengan bayangan offset yang mengecil.
- Kartu bahasa di katalog miring/bertingkat, lurus dan terangkat saat hover.
- `kbd` untuk petunjuk tombol `Spasi` di mode flashcard.
- Flashcard 3D flip, feedback benar/salah memakai tinta hijau/merah, kartu bergetar
  saat jawaban salah.
- Landing page punya "Kartu hari ini" yang bisa dibalik (diambil bergiliran dari
  flashcard nyata `LESSONS`), ledger "Tiga cara latihan", panel catatan progres
  dengan angka nyata + count-up, progress bar yang mengisi saat dimuat, garis
  stabilo judul yang menyapu masuk, dan reveal halus saat digulir. Semua animasi
  mati di bawah `prefers-reduced-motion`.
- Fokus keyboard memakai outline tinta; `prefers-reduced-motion` dihormati.

## Mikrocopy

- "Masih lupa" / "Sudah hafal", "Ulangi yang meleset", "Latihan lagi",
  "Pilih mode lain", "← Kembali ke mode", "Buka halaman".
