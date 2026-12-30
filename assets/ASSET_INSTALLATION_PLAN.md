# Rencana Pemasangan Aset DENRYU

Status: selesai, 30 Desember 2026. `npm --prefix apps/web run check:assets` memastikan semua file terpakai. Belum di-commit. Daftar `mounts.ts` di rencana ini diganti pemeriksaan otomatis yang membaca kode.

Cakupan: 3.041 file (333 MB), terdiri dari 2.554 file di `apps/web/public` dan 487 file di `docs/media`. Satu di antaranya, `models/manifest.json`, sudah dipakai app. Tabel di bawah mencakup semua folder, dan jumlahnya sudah dicocokkan dengan isi disk.

**Arti "terpasang":** file bisa dibuka pengguna dari UI, atau dipakai oleh README, dokumentasi, atau test sesuai tabel. File yang hanya tersimpan di folder tidak dihitung terpasang.

## Hasil pemeriksaan

- Semua file lolos cek format dasar. Tidak ada GLB, JSON, atau SVG yang gagal dibaca.
- Koordinat model master dan lingkungan cocok dengan scene sekarang.
- Model GLB tidak punya tekstur, dan bentuknya setara dengan scene prosedural yang sekarang. Peningkatan visual terbesar datang dari material PBR dan HDRI.
- Master GLB butuh 229 draw call, sedangkan batas proyek 90. Animasinya juga tidak ada.
- Sebagian model sangat sederhana (kotak atau silinder): LOD2, `animated`, `archetypes`, dan `ar`.
- Ada 26 file yang isinya sama persis dengan file lain. Semua tetap dipetakan.

## Keputusan yang dipakai

1. **Scene utama tetap prosedural**, lalu diberi PBR, HDRI, decal, dan properti. Dengan begitu putaran turbin, wicket gate, explode, dan section cut tetap jalan. GLB dipasang sebagai mode tampilan: Master, Component, LOD, CAD Clay, dan X-Ray.
2. **Halaman baru Learning Lab (`/resources`)** menampung isi `docs/media`. File disalin saat build, jadi tidak ada salinan ganda di repo. Situs menjadi sekitar 333 MB, masih di bawah batas 1 GB GitHub Pages.
3. **`constraints.md` perlu diubah.** Aturan 1.3 hanya mengizinkan satu simulator, sedangkan ada 24 widget kalkulator. Bagian 7 juga melarang simulator Pelton/Kaplan dan koneksi SCADA. Widget akan diberi label "alat belajar tambahan", dan Control Room diberi label "ilustrasi, bukan SCADA nyata".
4. **Aset berat dimuat saat dibutuhkan.** Audio mati secara default, dan reduced motion tetap dihormati.
5. **Aset serupa digabung di satu tempat**, misalnya tab Dark/Print untuk blueprint dan tab Ringkas/Detail untuk kartu bantuan. Halaman tidak dipenuhi kartu berulang.
6. **Satu dependensi baru:** `lottie-web`. Post-effect memakai modul bawaan Three.js.
7. **Tidak ada commit, push, atau deploy** tanpa perintah.

## Fase 0: Perbaikan sebelum dipasang

| Masalah | Jumlah | Perbaikan |
|---|---:|---|
| Path lokal Mac (termasuk username) di manifest AR | 6 file | Hapus sebelum file ini dipublikasikan |
| Path font KaTeX absolut, rusak di `/DenRyu/` | 20 path | Ubah menjadi relatif |
| Kamus `ar`, `ko`, `pt`, `zh` memakai struktur kunci berbeda | 4 file | Samakan dengan `en` |
| Tur kamera memakai koordinat sebelum remodel | 4 file | Hitung ulang dari `presets.ts` |
| Kartu SVG dengan teks terpotong ("...") | 241 file | Lengkapi dari data JSON, atau tampilkan teks penuh di sampingnya |
| Kartu SVG dengan tanda markdown mentah | 46 file | Bersihkan |
| Data plat bertentangan: trafo 55/60 MVA, generator 55,5/60 MVA, governor 40/63 bar | 6 file | Samakan dengan `denryu-unit-01.json`; nilai yang tidak ada di sana diberi label ilustratif |
| Ikon rusak di rambu keselamatan, stensil crane nyaris tak terlihat | 2 file | Buat ulang |

Fase ini juga membuat registry aset bertipe, helper URL yang aman untuk base path, loader dengan fallback, dan `check:assets`, yaitu skrip yang gagal bila ada file tanpa tempat pasang.

## Batasan yang perlu diketahui

- **Bahasa:** kamus hanya berisi 21 teks UI (navigasi, tab, kontrol). Audio dan subtitle tersedia dalam 10 bahasa, tetapi isi artikel tetap berbahasa Inggris.
- **Lisensi suara:** narasi dibuat dengan suara bawaan macOS, tetapi dicatat sebagai "MIT-compatible". Lisensi Apple mungkin membatasi suara itu untuk pemakaian pribadi non-komersial. Ini perlu dicek sebelum deploy publik.
- **Shader:** beberapa shader w5/w6 lebih sederhana dari namanya. Contohnya, shader "Sobel" dan "SSAO" tidak membaca gambar scene. Label di UI akan mengikuti efek yang sebenarnya.
- **Benchmark dan audit:** angka di grafik `benchmarks` belum diverifikasi, jadi diberi label ilustratif.

## Urutan pemasangan dan daftar lengkap

### Fase 1: Brand, font, PWA, dan ikon (91 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public` | 4 | `index.html`: favicon, apple-touch-icon, manifest PWA |
| `public/icons` | 5 | Manifest PWA |
| `public/social` | 2 | Tag Open Graph dan Twitter di `index.html` |
| `public/fonts` | 10 | `@font-face` lokal di `tokens.css`, menggantikan Google Fonts |
| `public/fonts/katex` | 20 | Font KaTeX lokal |
| `public/styles` | 2 | CSS KaTeX dan CSS cetak laporan |
| `public/images/brand` | 8 | Logo di header, footer, splash, dan header laporan |
| `public/images/brand-ext` | 6 | Logo tambahan dan sertifikat Journey |
| `public/icons/nav` | 6 | Menu navigasi di `AppShell` |
| `public/icons/ui` | 4 | Tombol global: audio, snapshot, reduced motion |
| `public/images/ui` | 11 | Empty state, loader, error, offline, overlay bantuan |
| `public/images/skeletons` | 6 | Loading skeleton tiap halaman |
| `public/icons/cursors` | 7 | Cursor viewport 3D |

### Fase 2: Material, cahaya, dan tekstur 3D (310 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/env` | 8 | Environment map di `StudioLighting` dan bayangan plinth |
| `public/env/skyboxes` | 4 | Pilihan latar langit |
| `public/env/time-of-day` | 12 | Pilihan waktu dan cuaca |
| `public/textures/pbr/*` | 69 | Material utama 36 komponen |
| `public/textures/pbr-ext/*` | 37 | Material khusus: bearing, isolasi, pagar, seal |
| `public/textures/pbr-w3/*` | 24 | Bendungan, spillway, lantai, cat industri |
| `public/textures/pbr-w5/*` | 24 | Panel, busbar, grating, handwheel |
| `public/textures/pbr-w6/*` | 24 | Flange, terowongan, porselen, laminasi, batuan |
| `public/textures/pbr-env/*` | 18 | Varian musim dan cuaca |
| `public/textures/trim-sheets/*` | 12 | Baut, louver, pipa, drainase |
| `public/textures/decals` | 23 | Papan nama dan panel pada mesh |
| `public/textures/nameplates` | 12 | Plat IEC dan kode warna pipa |
| `public/textures/normal-decals` | 12 | Detail las, baut, dan karat |
| `public/textures/shadows` | 6 | Bayangan kontak di tanah dan pit |
| `public/textures/lightmaps` | 8 | Lampu malam dan emisi |
| `public/textures/cookies` | 6 | Proyeksi lampu dan bayangan awan |
| `public/textures/matcaps` | 6 | Mode inspeksi MatCap |
| `public/textures/luts` | 5 | Filter warna dan aman buta warna |

### Fase 3: Model 3D (333 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/models` | 3 | Mode "Master GLB" (LOD0/LOD1) dan manifest |
| `public/models/components` | 78 | Mode "Component GLB" LOD0/LOD1 dan viewer detail di Inspector |
| `public/models/lod2` | 36 | LOD2 untuk perangkat ringan dan objek jauh |
| `public/models/cad-clay` | 36 | Mode CAD Clay |
| `public/models/xray-blueprints` | 36 | Mode X-Ray |
| `public/models/environment` | 14 | Lingkungan scene, menggantikan plinth/powerhouse prosedural bila lebih baik |
| `public/models/parts` | 14 | Geometri instanced dan viewer sub-part |
| `public/models/aux-systems` | 10 | Peralatan bantu di scene |
| `public/models/cutaways` | 8 | Tukar mesh saat Section Cut |
| `public/models/states` | 6 | Kondisi scene mengikuti skenario dan warning |
| `public/models/hardware` | 12 | Hardware detail di komponen induk |
| `public/models/props` | 10 | Properti hall dan bendungan |
| `public/models/kitbash` | 12 | Pipa, katup, dan pengikat di powerhouse |
| `public/models/sensors` | 8 | Layer "Sensors" di Anatomy |
| `public/models/tooling` | 10 | Layer "Maintenance" |
| `public/models/site-context` | 8 | Layer "Site context" |
| `public/models/protection-3d` | 10 | Layer "Protection" di switchyard dan powerhouse |
| `public/models/micro-cutaways` | 8 | Viewer potongan mikro di tab Construction |
| `public/models/animated` | 14 | Pemutar mekanisme di tab Operation |

### Fase 4: Efek visual dan shader (127 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/models/vfx-meshes` | 8 | Mesh aliran, torsi, fluks, dan pendinginan |
| `public/textures/vfx` | 13 | Tekstur air, partikel, dan bidang potong |
| `public/textures/caustics` | 8 | Animasi kaustik bawah air |
| `public/textures/flow-normals` | 8 | Arah aliran per bagian |
| `public/textures/procedural` | 6 | Noise untuk shader |
| `public/textures/masks` | 12 | Masker keausan dan karat |
| `public/textures/ramps` | 8 | Skala warna tekanan, suhu, kecepatan |
| `public/textures/overlays` | 7 | Overlay diagnostik dan kegagalan |
| `public/textures/hud-3d` | 10 | Penanda 3D dan datum elevasi |
| `public/textures/gizmo` | 6 | ViewCube |
| `public/shaders` | 9 | Shader inti: air, X-ray, potongan, termal |
| `public/shaders/w5` | 12 | Material dan post-effect yang dapat dipilih |
| `public/shaders/w6` | 12 | Material dan post-effect yang dapat dipilih |
| `public/data-packs/shaders` | 8 | Menu "Visual preset" |

### Fase 5: Halaman Plant Anatomy (655 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/icons/tabs` | 7 | Tab Inspector |
| `public/icons/toolbar` | 14 | Toolbar dan HierarchyTree |
| `public/icons/cameras` | 12 | Pemilih kamera |
| `public/icons/runner-modes` | 5 | Tombol 5 mode runner |
| `public/icons/relations` | 6 | Tab Relations |
| `public/icons/components` | 36 | Header Inspector dan fallback 2D |
| `public/icons/subsystems` | 6 | Grup subsistem |
| `public/images/components` | 36 | Gambar header Inspector |
| `public/images/tree-thumbs` | 36 | Avatar HierarchyTree |
| `public/images/locators` | 36 | Tab Overview: lokasi |
| `public/images/elevations` | 36 | Tab Overview: elevasi |
| `public/images/edu-cards` | 36 | Tab Overview: takeaway |
| `public/images/blueprints` | 36 | Tab Principle: blueprint gelap |
| `public/images/blueprints-light` | 36 | Blueprint versi cetak |
| `public/images/construction` | 36 | Tab Construction |
| `public/images/materials-spec` | 12 | Tab Construction: kartu material |
| `public/images/operation` | 36 | Tab Operation |
| `public/images/relations` | 36 | Tab Relations: peta tetangga |
| `public/images/rel-edges` | 36 | Tab Relations: kartu tiap relasi |
| `public/images/parameters` | 36 | Tab Parameters |
| `public/images/maintenance` | 36 | Tab Failure & Maint. |
| `public/images/fallback-popovers` | 36 | Popover di schematic 2D |
| `public/images/schematics` | 6 | Fallback 2D dan varian kontras/cetak |
| `public/images/schematics/subsystems` | 6 | Zoom subsistem di fallback 2D |
| `public/images/cameras` | 12 | Pratinjau pemilih kamera |
| `public/images/camera-diagrams` | 12 | Bantuan pemilih kamera |
| `public/images/runner-modes` | 5 | Kartu mode runner |
| `public/images/ribbons` | 6 | Pita header subsistem |
| `public/images/orthographics` | 6 | Tampak 3 sisi per subsistem |

### Fase 6: Overview dan Energy Journey (94 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/images/overview` | 7 | Rantai konversi 7 langkah |
| `public/images/subsystems` | 6 | Cover 6 subsistem |
| `public/images/personas` | 6 | Pilihan jalur belajar |
| `public/images/onboarding` | 6 | Tur pertama kali |
| `public/images/stages` | 9 | Diagram tiap tahap |
| `public/images/stages-bilingual` | 9 | Kartu tahap dwibahasa |
| `public/icons/stages` | 9 | Stepper 9 tahap |
| `public/data-packs/choreography` | 12 | Gerak kamera tiap tahap |
| `public/animations/svg-live` | 12 | Diagram bergerak di Journey dan Library |
| `public/images/certificates-tracks` | 6 | Sertifikat jalur belajar |
| `public/images/badges-achievements` | 12 | Lencana progres (disimpan lokal) |

### Fase 7: Simulator (160 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/icons/simulator` | 9 | Kontrol run/pause/step |
| `public/icons/conditions` | 5 | Kondisi operasi |
| `public/icons/variables` | 12 | Label input dan KPI |
| `public/icons/warnings` | 8 | Badge warning |
| `public/images/warnings-cards` | 8 | Penyebab dan tindakan warning |
| `public/images/scenarios` | 6 | Kartu skenario A-F |
| `public/images/scenarios-detail` | 6 | Detail skenario |
| `public/images/gauges` | 8 | 8 gauge yang mengikuti nilai simulasi |
| `public/images/sim-controls` | 13 | Bantuan tiap kontrol |
| `public/images/sim-charts-guide` | 5 | Bantuan grafik |
| `public/images/chart-guides` | 12 | Bantuan KPI dan grafik |
| `public/images/validation` | 6 | Pesan input tidak valid |
| `public/images/scada` | 6 | Tab Control Room (edukatif) |
| `public/images/annunciators` | 16 | Panel alarm Control Room |
| `public/images/sop` | 8 | Prosedur operasi |
| `public/data-packs/training-drills` | 8 | 8 drill berpanduan |
| `public/animations/lottie` | 12 | Loader dan umpan balik status |
| `public/data-packs` | 12 | 6 challenge, 4 tur kamera, 2 tema |

### Fase 8: Insights dan Technical Library (183 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/models/comparative` | 4 | Viewer perbandingan turbin |
| `public/models/archetypes` | 6 | Viewer tipe PLTA |
| `public/icons/analytics` | 8 | Header kategori dan grafik |
| `public/images/insights` | 13 | Kartu diagnosis dan sensitivitas |
| `public/images/charts` | 5 | Kurva analitik |
| `public/images/diagrams` | 5 | Diagram proses |
| `public/images/export` | 4 | Template ekspor laporan |
| `public/images/library` | 26 | Glosarium, rumus, kegagalan, asumsi |
| `public/images/library/refs` | 7 | Kartu referensi |
| `public/images/standards` | 7 | Detail referensi |
| `public/images/physics-deep` | 24 | Bagian "Deep physics" |
| `public/images/protection` | 16 | Bagian "Protection" |
| `public/images/sustainability` | 16 | Bagian "Sustainability" |
| `public/images/hydro-compare` | 9 | Bagian "Compare" |
| `public/images/rel-domains` | 6 | Peta relasi per domain |
| `public/images/si-units` | 6 | Konversi satuan |
| `public/images/accessibility` | 3 | Panduan aksesibilitas |
| `public/data-packs/case-studies` | 12 | 12 studi kasus |
| `public/data-packs/plants` | 6 | Tabel PLTA pembanding |

### Fase 9: Audio dan bahasa (583 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/audio/voiceover/ar` | 9 | Narasi tahap/subsistem (ar) |
| `public/audio/captions/ar` | 9 | Subtitle (ar) |
| `public/audio/voiceover/de` | 9 | Narasi tahap/subsistem (de) |
| `public/audio/captions/de` | 9 | Subtitle (de) |
| `public/audio/voiceover/en` | 15 | Narasi tahap/subsistem (en) |
| `public/audio/captions/en` | 9 | Subtitle (en) |
| `public/audio/voiceover/es` | 9 | Narasi tahap/subsistem (es) |
| `public/audio/captions/es` | 9 | Subtitle (es) |
| `public/audio/voiceover/fr` | 9 | Narasi tahap/subsistem (fr) |
| `public/audio/captions/fr` | 9 | Subtitle (fr) |
| `public/audio/voiceover/id` | 15 | Narasi tahap/subsistem (id) |
| `public/audio/captions/id` | 9 | Subtitle (id) |
| `public/audio/voiceover/ja` | 9 | Narasi tahap/subsistem (ja) |
| `public/audio/captions/ja` | 9 | Subtitle (ja) |
| `public/audio/voiceover/ko` | 9 | Narasi tahap/subsistem (ko) |
| `public/audio/captions/ko` | 9 | Subtitle (ko) |
| `public/audio/voiceover/pt` | 9 | Narasi tahap/subsistem (pt) |
| `public/audio/captions/pt` | 9 | Subtitle (pt) |
| `public/audio/voiceover/zh` | 9 | Narasi tahap/subsistem (zh) |
| `public/audio/captions/zh` | 9 | Subtitle (zh) |
| `public/audio/components/de` | 36 | Audio 36 komponen (de) |
| `public/audio/components/en` | 36 | Audio 36 komponen (en) |
| `public/audio/components/es` | 36 | Audio 36 komponen (es) |
| `public/audio/components/fr` | 36 | Audio 36 komponen (fr) |
| `public/audio/components/id` | 36 | Audio 36 komponen (id) |
| `public/audio/components/ja` | 36 | Audio 36 komponen (ja) |
| `public/audio/glossary/en` | 9 | Audio glosarium (en) |
| `public/audio/scenarios/en` | 6 | Penjelasan skenario (en) |
| `public/audio/glossary/id` | 9 | Audio glosarium (id) |
| `public/audio/scenarios/id` | 6 | Penjelasan skenario (id) |
| `public/audio/ambient` | 12 | Ambience per area |
| `public/audio/stems` | 8 | Suara turbin mengikuti rpm dan debit |
| `public/audio/spatial-3d` | 10 | Sumber suara 3D |
| `public/audio/weather` | 6 | Suara cuaca |
| `public/audio/soundscapes` | 12 | Musik latar opsional per halaman |
| `public/audio/sfx` | 21 | Efek simulator dan UI |
| `public/audio/sfx-plant` | 24 | Efek per komponen |
| `public/audio/micro-ui` | 12 | Umpan balik UI |
| `public/audio/alarms` | 8 | Alarm prioritas |
| `public/audio/scada-alarms` | 12 | Nada warning simulator |
| `public/audio/sonification` | 10 | Mode sonifikasi aksesibilitas |
| `public/i18n` | 10 | Pemilih 10 bahasa |

### Fase 10: Halaman baru Learning Lab (`/resources`) (438 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `public/models/ar` | 6 | Viewer AR tabletop |
| `public/data-packs/ar` | 6 | Hotspot viewer AR |
| `public/images/ar-markers` | 6 | Marker AR siap cetak |
| `docs/media` | 20 | Poster, demo, lembar kerja; hero juga di README |
| `docs/media/3d-print` | 4 | Unduhan STL |
| `docs/media/3d-print/*` | 24 | Unduhan STL |
| `docs/media/laser-cut` | 8 | Unduhan laser-cut |
| `docs/media/interactive-widgets` | 12 | 12 kalkulator |
| `docs/media/interactive-widgets-pro` | 12 | 12 alat lanjutan |
| `docs/media/curriculum/*` | 80 | Slide, kartu, kuis, manual, poster |
| `docs/media/lab-worksheets` | 16 | Modul lab dan kunci dosen |
| `docs/media/lms` | 6 | Paket Moodle/QTI |
| `docs/media/datasets` | 12 | Unduhan CSV |
| `docs/media/datasets-adv` | 6 | Unduhan CSV |
| `docs/media/science-datasets` | 18 | Unduhan CSV |
| `docs/media/notebooks` | 6 | Unduhan Jupyter |
| `docs/media/notebooks-adv` | 6 | Unduhan Jupyter |
| `docs/media/cad-plates-a3` | 6 | Pelat CAD A3 |
| `docs/media/exhibition-a1` | 6 | Panel A1 |
| `docs/media/kiosk` | 4 | Materi kios |
| `docs/media/id` | 4 | Materi cetak Indonesia |
| `docs/media/wallpapers` | 6 | Wallpaper |
| `docs/media/shorts` | 12 | Galeri video |
| `docs/media/comparisons` | 12 | Galeri video |
| `docs/media/feature-demos` | 8 | Galeri video dan bantuan |
| `docs/media/section-cuts` | 8 | Galeri video |
| `docs/media/subsystem-turntables` | 12 | Galeri 360 derajat |
| `docs/media/turntables` | 12 | Galeri 360 derajat |
| `docs/media/tod-showcases` | 8 | Galeri video |
| `docs/media/energy-flow-clips` | 6 | Galeri video; juga di Journey |
| `docs/media/stage-loops` | 18 | Pratinjau tiap tahap Journey |
| `docs/media/scenario-loops` | 12 | Pratinjau skenario |
| `docs/media/sim-3d-demos` | 12 | Pratinjau skenario 3D |
| `docs/media/runner-mode-videos` | 6 | Pratinjau mode runner |
| `docs/media/publishing` | 18 | Kit publikasi |
| `docs/media/community` | 6 | Kit komunitas |
| `docs/media/social-cards-w6` | 8 | Kit media sosial |
| `docs/media/banners-w6` | 6 | Kit banner |

### Fase 11: README, API, dan test (67 file)

| Folder | File | Dipasang di |
|---|---:|---|
| `docs/media/api` | 4 | `API_CONTRACT.md` dan Swagger |
| `docs/media/api-examples` | 10 | `API_CONTRACT.md` dan test API |
| `docs/media/benchmarks` | 8 | README, diberi label ilustratif sampai diukur |
| `docs/media/baselines` | 6 | Pembanding "sebelum" untuk uji visual |
| `docs/media/design-system` | 8 | `DESIGN.md` |
| `docs/media/dev` | 3 | `ASSET_GUIDELINES.md` dan `TEST_PLAN.md` |
| `docs/media/dev-arch` | 6 | `ARCHITECTURE.md` |
| `docs/media/qa` | 4 | Halaman kalibrasi render |
| `docs/media/store-assets` | 6 | Screenshots di manifest PWA |
| `docs/media/test-fixtures` | 6 | Vitest dan pytest |
| `docs/media/science-datasets/schemas` | 6 | Validasi data di test |

## Fase 12: Pemeriksaan akhir

1. `check:assets`: 3.041 dari 3.041 file punya tempat pasang, dan setiap URL bisa dimuat.
2. Typecheck, lint, Vitest, Playwright, pytest, dan `cargo test` lulus.
3. Semua GLB, shader, audio, video, dan widget dibuka di browser tanpa error console.
4. Build diuji dengan base path `/DenRyu/`, mode offline, fallback 2D, layar ponsel, dan reduced motion.
5. Draw call, jumlah segitiga, dan waktu muat awal diukur sebelum dan sesudah pemasangan.
6. Screenshot README, `ASSET_LICENSE_LOG.md`, dan `constraints.md` diperbarui.

Setiap fase ditutup dengan typecheck, test, dan cek visual sebelum lanjut. Kalau satu aset gagal, aset itu diperbaiki atau dicatat di laporan akhir, dan fase lain tetap jalan.
