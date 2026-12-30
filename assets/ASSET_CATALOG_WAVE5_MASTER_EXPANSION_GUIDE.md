# DENRYU — Katalog Ekspansi Aset Gelombang 5 (Master Ecosystem Completion) & Petunjuk Pemasangan Lengkap

> **Dokumen ini adalah panduan ekspansi Gelombang 5 (Wave 5 — Master Ecosystem Completion)** yang memetakan **537 file aset tambahan baru** lintas **14 kategori baru (Kategori 55 – Kategori 68)** untuk proyek **DENRYU — Power Plant Anatomy & Energy Systems Explorer** (`denryu-hydro-unit-01`, PLTA konvensional Francis 50 MW / 24-kutub / 50 Hz) dengan **0% duplikasi** terhadap **1.963 file aset** yang telah selesai diproduksi dan tervalidasi pada Gelombang 1–4 — melengkapi total ekosistem aset DENRYU menjadi tepat **2.500 file** lintas **68 kategori**!
>
> **Status & Batasan Dokumen:** Hanya analisis codebase, spesifikasi daftar aset, dan petunjuk lokasi pemasangan. Tidak ada file aset biner Gelombang 5 yang dibuat pada tahap ini, dan **tidak ada satu pun kode aplikasi** (`apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, `data/`) yang diubah.

---

## 1. Ringkasan Eksekutif & Jaminan Zero-Overlap

| Gelombang | Cakupan Kategori | Dokumen Panduan | Jumlah File | Status |
| --- | --- | --- | ---: | --- |
| **Gelombang 1** | Kategori 1 – Kategori 12 | [`ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`](./ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) | **467 file** | Selesai & tervalidasi (`78.70 MB`) |
| **Gelombang 2** | Kategori 13 – Kategori 26 | [`ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md) | **484 file** | Selesai & tervalidasi (`58.44 MB`) |
| **Gelombang 3** | Kategori 27 – Kategori 40 | [`ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md) | **466 file** | Selesai & tervalidasi (`42.96 MB`) |
| **Gelombang 4** | Kategori 41 – Kategori 54 | [`ASSET_CATALOG_WAVE4_ULTRA_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE4_ULTRA_EXPANSION_GUIDE.md) | **546 file** | Selesai & tervalidasi (`33.25 MB`) |
| **Gelombang 5 (Dokumen Ini)** | **Kategori 55 – Kategori 68** | **`ASSET_CATALOG_WAVE5_MASTER_EXPANSION_GUIDE.md`** | **537 file** | Terpetakan 100% — siap diproduksi |
| **TOTAL EKOSISTEM DENRYU** | **68 Kategori Aset Lengkap** | **5 Dokumen Katalog Modular** | **2.500 file** | 0% tumpang tindih path/konsep |

### Tabel Rekapitulasi 14 Kategori Baru Gelombang 5 (Kategori 55 – Kategori 68)

| No | Kategori Ekspansi (Gelombang 5) | Direktori Target Utama (Baru — 0% Overlap) | Jumlah File | Prioritas |
| :---: | --- | --- | ---: | :---: |
| **55** | Ekspansi 3D Tahap 5 (36 Komponen `CAD-Clay` Neutral Review, 12 Kitbash Pipa/Katup Industri & 8 Probe Sensor SCADA 3D) | `apps/web/public/models/{cad-clay,kitbash,sensors}/` | **56** | W5-P1 |
| **56** | Ekspansi Tekstur Tahap 5 (8 Set PBR Instrumentasi/Elektrikal Mikro, 12 Masker Weathering/Aliran & 8 Scientific Colormap Ramps) | `apps/web/public/textures/{pbr-w5,masks,ramps}/` | **44** | W5-P1 |
| **57** | 36 Kartu Parameter Komponen (`Inspector` Tab `Parameters`), 6 Kartu Konversi Satuan SI (`TechnicalLibraryPage`) & 6 Kartu Batas Validasi `SimulationError` | `apps/web/public/images/{parameters,si-units,validation}/` | **48** | W5-P0 |
| **58** | 36 Kartu Penjelasan Edukatif *"Real-World vs. DENRYU Model"* (`educationalExplanation`) & 9 Kartu Transformasi Energi Bilingual (`EN+ID`) | `apps/web/public/images/{edu-cards,stages-bilingual}/` | **45** | W5-P0 |
| **59** | 36 Avatar Mikro Sidebar `HierarchyTree` (`128×128` `.webp`) & 36 Kartu Popover Zoom Hotspot 2D Fallback (`PlantSchematic2DFallback.tsx`) | `apps/web/public/images/{tree-thumbs,fallback-popovers}/` | **72** | W5-P0 |
| **60** | Ekspansi Lokalisasi 10 Bahasa Global — 36 Audio Komponen Jepang (`ja`), Narasi+WebVTT Mandarin (`zh`), Korea (`ko`), Portugis (`pt`), Arab (`ar` RTL) & 4 Kamus UI JSON | `apps/web/public/audio/{components/ja,voiceover/{zh,ko,pt,ar},captions/{zh,ko,pt,ar}}/`, `apps/web/public/i18n/` | **112** | W5-P2 |
| **61** | 16 Infografis Rekayasa Keberlanjutan, Jejak Karbon LCA, Ekonomi LCOE, Ekologi Sungai & Keamanan Bendungan ICOLD | `apps/web/public/images/sustainability/` | **16** | W5-P2 |
| **62** | 12 Shader GLSL Lanjutan (Caustics, Triplanar Cliff, Corona HV, Blue-Noise Dither, Heatmap) & 8 Shader Visual Preset JSONs | `apps/web/public/shaders/w5/`, `apps/web/public/data-packs/shaders/` | **20** | W5-P1 |
| **63** | 10 Koleksi Payload/Skema FastAPI & OpenAPI/Postman (`apps/api`) + 8 Grafik Benchmark Performa Engine WASM/GPU/PWA | `docs/media/{api-examples,benchmarks}/` | **18** | W5-P2 |
| **64** | 12 Soundscape Ambient Generatif Kios/Dokumenter & 12 Mikro-SFX Interaksi UI Ultra-Halus (`< 180 ms`, `.ogg` Opus 48 kHz) | `apps/web/public/audio/{soundscapes,micro-ui}/` | **24** | W5-P2 |
| **65** | Paket Cetak & Pameran Skala Besar Tahap 5 (6 Panel Dinding Museum Bilingual A1, 6 Pelat CAD Mekanis A3 & 6 Model 3D-Print Detail `.stl`) | `docs/media/{exhibition-a1,cad-plates-a3,3d-print/detail-parts}/` | **18** | W5-P3 |
| **66** | 12 Widget & Kalkulator Interaktif HTML5 Offline Mandiri (Buka Langsung via `file://` Tanpa Server: Orifis, Sync, Cavitation, Flashcards, Kuis 50 Soal, Game Synchroscope) | `docs/media/interactive-widgets/` | **12** | W5-P3 |
| **67** | 6 Turntable 360° Sub-Sistem Penuh (`SubA`–`SubF`), 4 Klip Waktu-Hari & 4 Klip Sapuan Section-Cut X/Y/Z (`.webm` + `.gif`) | `docs/media/{subsystem-turntables,tod-showcases,section-cuts}/` | **28** | W5-P3 |
| **68** | 6 Kartu Jalur Persona Pengguna, 6 Slide Onboarding Tur Pertama, 6 Sertifikat Jalur Spesialisasi (`EN/ID`) & 6 Wallpaper Lab Desktop (`1600×900`) | `apps/web/public/images/{personas,onboarding,certificates-tracks}/`, `docs/media/wallpapers/` | **24** | W5-P1 |
| | **TOTAL ASET EKSPANSI GELOMBANG 5** | | **537 file** | |

---

## 2. Landasan Audit Codebase Gelombang 5

Penelusuran mendalam terhadap berkas sumber yang belum sepenuhnya memiliki pasangan visual di Gelombang 1–4 menemukan celah nyata berikut:

1. **Penuntasan 7/7 Tab `ComponentInspector.tsx` & `educationalExplanation`:** Tab `Parameters` (`L267–318`) dan kotak *Educational Takeaway* (`L100–107` dari `components.json` field `educationalExplanation`) adalah bagian terakhir di inspector yang belum memiliki pasangan grafis khusus 36/36 komponen → ditutup **Kategori 57A & 58A**.
2. **Tabel `SI_UNITS` di `TechnicalLibraryPage.tsx:12–19` & `SimulationError` di `crates/denryu-engine/src/types.rs:144–158`:** Keenam besaran SI (`H, Q, P, T, n_s/ω, E`) dan batas validasi input Rust (`NonFiniteInput`, `OutOfRange`, `InvalidTimestep`) belum memiliki kartu visual referensi cepat → ditutup **Kategori 57B & 57C**.
3. **Daftar 36 Komponen `HierarchyTree.tsx:108–168` & 36 Hotspot `PlantSchematic2DFallback.tsx:15–83`:** Sidebar hierarki belum memiliki avatar mikro `128×128` di tiap baris, dan mode 2D fallback (`HOTSPOTS` 36 kotak koordinat `(x, y, w, h)`) belum memiliki kartu popover zoom komponen → ditutup **Kategori 59**.
4. **Kontrak REST FastAPI `apps/api/app/routes/analytics.py:21–41`:** Ketiga endpoint POST (`/sensitivity`, `/compare-scenarios`, `/validate-output`) belum disertai koleksi OpenAPI/Postman/mock payload siap uji serta grafik benchmark performa WASM/GPU → ditutup **Kategori 63**.
5. **10 Bahasa Global & Alat Bantu Kelas Mandiri Tanpa Server:** Melengkapi 6 bahasa (`en/id/ja/es/fr/de`) dengan 4 bahasa besar dunia pusat pembangkit hidro (`zh` Mandarin, `ko` Korea, `pt` Portugis Brasil, `ar` Arab RTL) + 36 audio komponen `ja`, serta 12 widget kalkulator/trainer HTML5 mandiri offline (`file://`) → ditutup **Kategori 60 & 66**.
6. **Keberlanjutan, Sensor 3D, Shader Lanjutan & Panel Museum A1:** Menutup kebutuhan presentasi publik, pameran museum 6 panel A1, sensor SCADA 3D, shader colormap/caustics, soundscape kios, dan turntable subsistem penuh → ditutup **Kategori 55, 56, 61, 62, 64, 65, 67, & 68**.

---

## 3. Daftar Lengkap 537 Aset Gelombang 5 & Petunjuk Pemasangan

---

### KATEGORI 55: Ekspansi 3D Tahap 5 — 36 Komponen `CAD-Clay`, 12 Kitbash Industri & 8 Probe Sensor SCADA 3D (`56 file` `.glb`)

*Format: glTF 2.0 binary (`.glb`), `+Y Up / +X Downstream`, skala `1 unit = 1 m`.*

#### 55A. 36 Neutral `CAD-Clay` Design-Review Component Models (`apps/web/public/models/cad-clay/`)

| Range ID Aset | Pola Path (`apps/web/public/models/cad-clay/clay-<componentId>.glb`) | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W5-CLY-001` – `W5-CLY-036` | `clay-comp-reservoir.glb` … `clay-comp-downstream-channel.glb` (**36/36 komponen kanonik**) | Material matte-clay netral (`#C8D1DA`, `roughness 0.82`, `metalness 0.0`) untuk mode tinjauan geometri CAD murni tanpa gangguan warna | `PlantScene.tsx` (mode *Clay / CAD Review Shading*) & render cetak makalah teknik |

#### 55B. 12 Modular Industrial Pipe, Valve & Fastener Kitbash Parts (`apps/web/public/models/kitbash/`)

| Range ID Aset | Daftar 12 File (`apps/web/public/models/kitbash/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W5-KB-001` – `W5-KB-006` | `kb-gate-valve-handwheel.glb`, `kb-swing-check-valve.glb`, `kb-butterfly-bypass-valve.glb`, `kb-expansion-bellows-joint.glb`, `kb-flanged-90deg-elbow.glb`, `kb-pressure-relief-valve.glb` | Detail pipa pendingin, jalur bypass MIV, & sistem drainase di `SubBConveyance.tsx`, `SubCTurbine.tsx`, `SubDGenerator.tsx` |
| `W5-KB-007` – `W5-KB-012` | `kb-tee-junction-manifold.glb`, `kb-sight-glass-flow-meter.glb`, `kb-ibeam-pipe-bracket.glb`, `kb-cable-gland-junction-box.glb`, `kb-grounding-copper-clamp.glb`, `kb-concrete-anchor-plate.glb` | Dekorasi rekayasa otentik (`isDecorative: true`) pada `Powerhouse.tsx` & `SubEElectrical.tsx` |

#### 55C. 8 Physical SCADA Instrumentation & Sensor 3D Probes (`apps/web/public/models/sensors/`)

| ID Aset | Target File Path | Sensor & Variabel Telemetri yang Diukur | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W5-SNS-001` | `apps/web/public/models/sensors/sens-piezometer-pressure-transmitter.glb` | Pemancar tekanan piezometer pipa pesat (`netHeadM` / tekanan statis bar) | `SubBConveyance.tsx` (`comp-penstock` & `comp-dam` gallery) |
| `W5-SNS-002` | `apps/web/public/models/sensors/sens-ultrasonic-flow-transducer.glb` | Pasangan transduser aliran ultrasonik lintas-jalur (`actualFlowRateM3s`) | `SubBConveyance.tsx` (dinding luar `comp-penstock`) |
| `W5-SNS-003` | `apps/web/public/models/sensors/sens-proximity-shaft-vibration-probe.glb` | Probe arus eddy X/Y pemantau getaran & runout poros (`comp-bearings`) | `SubDGenerator.tsx` (`comp-main-shaft` & `comp-bearings`) |
| `W5-SNS-004` | `apps/web/public/models/sensors/sens-rtd-stator-temperature-probe.glb` | Sensor suhu RTD Pt100 belitan stator & bantalan aksial (`generatorLossW`) | `SubDGenerator.tsx` (`comp-stator-winding`, `comp-bearings`) |
| `W5-SNS-005` | `apps/web/public/models/sensors/sens-airgap-flux-hall-sensor.glb` | Sensor celah udara & fluks magnet Hall-effect pada inti stator 24-kutub | `SubDGenerator.tsx` (`comp-stator`, `comp-rotor`) |
| `W5-SNS-006` | `apps/web/public/models/sensors/sens-acoustic-cavitation-hydrophone.glb` | Hidrofon akustik dinding draft tube pendeteksi gelembung kavitasi & vortex 1,2 Hz | `SubCTurbine.tsx` (`comp-draft-tube` leher atas) |
| `W5-SNS-007` | `apps/web/public/models/sensors/sens-optical-tachometer-250rpm.glb` | Takometer optik roda gigi pendeteksi kecepatan sinkron `250.0 rpm` & overspeed | `SubDGenerator.tsx` (kopling poros atas) |
| `W5-SNS-008` | `apps/web/public/models/sensors/sens-headwater-radar-level-gauge.glb` | Radar non-kontak pengukur elevasi muka air waduk (`EL +86.0 m FSL`) | `SubAReservoirDam.tsx` (tepi hulu puncak bendungan) |

---

### KATEGORI 56: Ekspansi Tekstur Tahap 5 — 8 PBR Instrumentasi, 12 Masker Weathering & 8 Colormap Ramps (`44 file` `.png`)

#### 56A. 8 Instrumentation & Electrical Micro-Detail PBR Sets (`24 file`: `albedo.png`, `normal.png`, `orm.png` `1024²` di `apps/web/public/textures/pbr-w5/`)

| Range ID Aset | Direktori Material (`pbr-w5/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W5-PB5-001` – `W5-PB5-004` | `galvanized-spangle-sheet/`, `anodized-black-instrument-panel/`, `knurled-brass-valve-wheel/`, `ceramic-alumina-white-collar/` | Panel instrumen SCADA, roda katup kitbash, dan kerah isolator sensor (`SubD`/`SubE`/`Powerhouse`) |
| `W5-PB5-005` – `W5-PB5-008` | `braided-steel-hydraulic-hose/`, `fiberglass-grating-safety-green/`, `phenolic-terminal-block-brown/`, `epoxy-insulated-copper-busbar/` | Selang hidrolik servomotor wicket gate, lantai walkway anti-selip, blok terminal, & busbar tembaga berisolasi |

#### 56B. 12 Procedural Weathering, Erosion & Flow Shader Masks (`apps/web/public/textures/masks/`, `512×512` `.png`)

| Range ID Aset | Daftar 12 File (`apps/web/public/textures/masks/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W5-MSK-001` – `W5-MSK-006` | `mask-edge-wear-metallic.png`, `mask-cavity-dirt-crevice.png`, `mask-waterline-wetness-grad.png`, `mask-cavitation-erosion-zone.png`, `mask-thermal-stator-hotspot.png`, `mask-magnetic-pole-alternation.png` | Input alpha/blend mask untuk material custom & GLSL shader di `SubA`–`SubF` |
| `W5-MSK-007` – `W5-MSK-012` | `mask-concrete-spalling-crack.png`, `mask-rust-drip-vertical.png`, `mask-oil-film-sheen-ring.png`, `mask-mineral-scale-crust.png`, `mask-weld-heat-affected-zone.png`, `mask-airflow-dust-streaks.png` | Layering detail usia pakai (aging/maintenance mode) tanpa mengganti seluruh tekstur PBR |

#### 56C. 8 Scientific False-Color Colormap Gradient Ramps (`apps/web/public/textures/ramps/`, `256×32` `.png`)

| Range ID Aset | Daftar 8 File (`apps/web/public/textures/ramps/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W5-RMP-001` – `W5-RMP-008` | `ramp-pressure-blue-to-red.png`, `ramp-velocity-cyan-to-gold.png`, `ramp-efficiency-red-amber-green.png`, `ramp-thermal-ironbow-ir.png`, `ramp-magnetic-flux-bipolar.png`, `ramp-cavitation-sigma-risk.png`, `ramp-stress-vonmises-rainbow.png`, `ramp-elevation-bathymetry-hypsometric.png` | Sampler 1D LUT warna saintifik pada `FlowVisualizers.tsx` & shader `w5/` (`Kat. 62`) |

---

### KATEGORI 57: 36 Kartu Parameter Komponen, 6 Kartu Konversi SI & 6 Kartu Validasi `SimulationError` (`48 file` `.svg`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **57A. 36 Component Parameter Spec Cards** | `W5-PRM-001` – `W5-PRM-036` | `apps/web/public/images/parameters/param-<componentId>.svg` (**36/36 komponen kanonik**, memuat semua `engineeringParameters[]` + status plant-dependent/konstan) | `ComponentInspector.tsx:267–318` (menuntaskan visualisasi **tab ke-7 `Parameters`**!) |
| **57B. 6 SI Engineering Quantity Conversion Cards** | `W5-SIU-001` – `W5-SIU-006` | `apps/web/public/images/si-units/`: `si-unit-head-h.svg`, `si-unit-flow-q.svg`, `si-unit-power-p.svg`, `si-unit-torque-t.svg`, `si-unit-speed-ns-omega.svg`, `si-unit-energy-e.svg` | `TechnicalLibraryPage.tsx:12–19,162–188` (kartu visual pendamping tabel `SI_UNITS`) |
| **57C. 6 Input Validation & Boundary Guard Cards** | `W5-VAL-001` – `W5-VAL-006` | `apps/web/public/images/validation/`: `val-head-range.svg`, `val-flow-range.svg`, `val-gate-range.svg`, `val-efficiency-range.svg`, `val-load-range.svg`, `val-nonfinite-guard.svg` | `ControlDeck.tsx` & dokumentasi `SimulationError` (`crates/denryu-engine/src/types.rs:144–158`) |

---

### KATEGORI 58: 36 Kartu Edukasi *"Real-World vs. DENRYU Model"* & 9 Kartu Transformasi Energi Bilingual (`45 file` `.svg`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **58A. 36 Educational Takeaway Comparison Cards** | `W5-EDU-001` – `W5-EDU-036` | `apps/web/public/images/edu-cards/edu-<componentId>.svg` (**36/36 komponen**, memisahkan visual *Prinsip Fisika Nyata* vs *Penyederhanaan Digital Twin DENRYU* langsung dari `educationalExplanation`) | `ComponentInspector.tsx:100–107` (kotak *Educational Takeaway* di tab `Overview`) |
| **58B. 9 Bilingual Energy Stage Transformation Cards (`EN+ID`)** | `W5-STB-001` – `W5-STB-009` | `apps/web/public/images/stages-bilingual/stage-bilingual-01-water-storage.svg` … `stage-bilingual-09-water-discharge.svg` | `EnergyJourneyPage.tsx` (mode papan kelas bilingual & proyektor kuliah) |

---

### KATEGORI 59: 36 Avatar Mikro Sidebar `HierarchyTree` & 36 Popover Zoom 2D Fallback (`72 file`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **59A. 36 Sidebar Hierarchy Micro-Thumbnails (`128×128` `.webp`)** | `W5-TRM-001` – `W5-TRM-036` | `apps/web/public/images/tree-thumbs/tree-<componentId>.webp` (dipotong & dioptimasi dari render 3D kanonik, `< 4 KB` per file) | `HierarchyTree.tsx:126–141` (avatar mini di kiri nama setiap dari 36 komponen!) |
| **59B. 36 2D Fallback Hotspot Hover Popover Cards (`360×180` `.svg`)** | `W5-POP-001` – `W5-POP-036` | `apps/web/public/images/fallback-popovers/pop-<componentId>.svg` (memuat koordinat exact `HOTSPOTS` dari `PlantSchematic2DFallback.tsx:15–52`, subsistem, & variabel simulasi) | `PlantSchematic2DFallback.tsx:155–190` (tooltip visual saat hover/fokus keyboard pada mode 2D) |

---

### KATEGORI 60: Ekspansi Lokalisasi 10 Bahasa Global — 36 Komponen `ja`, Bahasa `zh`, `ko`, `pt`, `ar` RTL & 4 Kamus UI (`112 file`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **60A. 36 Japanese Component Audio Briefs (`.mp3`)** | `W5-CMPJ-001` – `W5-CMPJ-036` | `apps/web/public/audio/components/ja/audio-<componentId>.mp3` (`36 file`, suara `Kyoko`, `-16 LUFS`) | `ComponentInspector.tsx:63–81` (audio komponen Bahasa Jepang selaras nama `DENRYU / 電流`) |
| **60B. 9 Mandarin Stage Voiceovers + 9 VTT (`zh`)** | `W5-ZH-001` – `W5-ZH-018` | `apps/web/public/audio/voiceover/zh/vo-stage-01..09-*.mp3` (`9`) & `captions/zh/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (`ZH` — negara PLTA terbesar dunia) |
| **60C. 9 Korean Stage Voiceovers + 9 VTT (`ko`)** | `W5-KO-001` – `W5-KO-018` | `apps/web/public/audio/voiceover/ko/vo-stage-01..09-*.mp3` (`9`) & `captions/ko/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (`KO`) |
| **60D. 9 Portuguese Stage Voiceovers + 9 VTT (`pt`)** | `W5-PT-001` – `W5-PT-018` | `apps/web/public/audio/voiceover/pt/vo-stage-01..09-*.mp3` (`9`) & `captions/pt/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (`PT` — Brasil/Itaipu hidro) |
| **60E. 9 Arabic Stage Voiceovers + 9 VTT (`ar` RTL)** | `W5-AR-001` – `W5-AR-018` | `apps/web/public/audio/voiceover/ar/vo-stage-01..09-*.mp3` (`9`) & `captions/ar/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (`AR` dengan dukungan caption RTL) |
| **60F. 4 Global UI Localization Dictionaries (`.json`)** | `W5-UIG-001` – `W5-UIG-004` | `apps/web/public/i18n/ui-strings-{zh,ko,pt,ar}.json` (melengkapi `en/id/ja/es/fr/de` Gelombang 4 → **10 bahasa lengkap**, dengan flag `"dir": "rtl"` pada `ar`) | `AppShell.tsx` & `uiStore.ts` |

---

### KATEGORI 61: 16 Infografis Keberlanjutan, Jejak Karbon LCA, Ekonomi LCOE, Ekologi & Keamanan Bendungan (`16 file` `.svg`)

*Direktori: `apps/web/public/images/sustainability/` (`860×440` SVG bertema lab gelap DENRYU).*

| Range ID Aset | Daftar 16 File (`apps/web/public/images/sustainability/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W5-SUS-001` – `W5-SUS-008` | `sust-01-lifecycle-co2-comparison.svg`, `sust-02-annual-homes-powered-245gwh.svg`, `sust-03-lcoe-cost-breakdown-50mw.svg`, `sust-04-capacity-factor-vs-solar-wind.svg`, `sust-05-grid-inertia-spinning-stability.svg`, `sust-06-pumped-storage-grid-battery-role.svg`, `sust-07-ecological-minimum-e-flow.svg`, `sust-08-fish-passage-survival-design.svg` | `OverviewPage.tsx` (seksi dampak energi bersih) & `TechnicalLibraryPage.tsx` |
| `W5-SUS-009` – `W5-SUS-016` | `sust-09-sediment-flushing-management.svg`, `sust-10-dissolved-oxygen-aeration-runner.svg`, `sust-11-icold-dam-safety-instrumentation.svg`, `sust-12-seismic-pseudostatic-dam-check.svg`, `sust-13-climate-change-inflow-scenarios.svg`, `sust-14-plant-50yr-lifecycle-overhaul-timeline.svg`, `sust-15-water-energy-food-nexus.svg`, `sust-16-un-sdg7-sdg13-alignment.svg` | `EngineeringInsightsPage.tsx` & modul kuliah Energi Terbarukan |

---

### KATEGORI 62: 12 Shader GLSL Lanjutan & 8 Shader Visual Preset JSONs (`20 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **62A. 12 Advanced WebGL2 GLSL Shaders** | `W5-SHD-001` – `W5-SHD-012` | `apps/web/public/shaders/w5/`: `denryu-underwater-caustics-proj.glsl`, `denryu-water-foam-shoreline.glsl`, `denryu-triplanar-rock-cliff.glsl`, `denryu-anisotropic-brushed-runner.glsl`, `denryu-corona-hv-discharge.glsl`, `denryu-blue-noise-dither-post.glsl`, `denryu-fresnel-selection-outline.glsl`, `denryu-velocity-streamline-ribbon.glsl`, `denryu-pressure-heatmap-conduit.glsl`, `denryu-oil-film-interference.glsl`, `denryu-rain-streaks-screen.glsl`, `denryu-depth-fog-valley.glsl` | `PlantScene.tsx`, `FlowVisualizers.tsx`, & `SubA`–`SubF` (`ShaderMaterial` Three.js) |
| **62B. 8 Shader Visual Preset Config JSONs** | `W5-SHP-001` – `W5-SHP-008` | `apps/web/public/data-packs/shaders/`: `shader-preset-museum-dark.json`, `shader-preset-cad-xray.json`, `shader-preset-thermal-audit.json`, `shader-preset-hydraulic-pressure.json`, `shader-preset-em-flux-viz.json`, `shader-preset-cavitation-alert.json`, `shader-preset-rainy-monsoon.json`, `shader-preset-wireframe-clay.json` | Preset tampilan cepat 1-klik di `AnatomyToolbar.tsx` |

---

### KATEGORI 63: 10 Contoh Payload FastAPI / OpenAPI / Postman & 8 Grafik Benchmark Performa (`18 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **63A. 10 FastAPI / OpenAPI / Postman Reference JSONs** | `W5-API-001` – `W5-API-010` | `docs/media/api-examples/`: `req-sensitivity-head.json`, `res-sensitivity-head.json`, `req-compare-scenarios-a-f.json`, `res-compare-scenarios-a-f.json`, `req-validate-output-pass.json`, `res-validate-output-pass.json`, `res-error-422-max-steps.json`, `res-plant-config-unit01.json`, `postman-collection-denryu-v1.json`, `openapi-denryu-analytics-v1.json` | Integrasi & QA `apps/api/app/routes/analytics.py` dan `analyticsClient.ts` |
| **63B. 8 Engineering Performance Benchmark SVGs** | `W5-BNC-001` – `W5-BNC-008` | `docs/media/benchmarks/`: `bench-01-wasm-vs-ts-step-latency.svg`, `bench-02-lod0-lod1-lod2-gpu-frametime.svg`, `bench-03-asset-bundle-size-budget.svg`, `bench-04-memory-footprint-webgl-vs-2d.svg`, `bench-05-parity-error-distribution-1000pts.svg`, `bench-06-startup-cold-boot-waterfall.svg`, `bench-07-offline-pwa-cache-coverage.svg`, `bench-08-accessibility-lighthouse-audit.svg` | Dokumentasi teknis `TEST_PLAN.md`, paper akademis, & README |

---

### KATEGORI 64: 12 Soundscape Ambient Generatif Kios & 12 Mikro-SFX UI Ultra-Halus (`24 file` `.ogg` Opus 48 kHz)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **64A. 12 Royalty-Free Generative Ambient Soundscapes** | `W5-BGM-001` – `W5-BGM-012` | `apps/web/public/audio/soundscapes/`: `bgm-01-museum-kiosk-calm-loop.ogg`, `bgm-02-overview-epic-drone-loop.ogg`, `bgm-03-anatomy-focus-minimal-loop.ogg`, `bgm-04-journey-water-pulse-loop.ogg`, `bgm-05-simulator-lab-tech-loop.ogg`, `bgm-06-insights-analytical-pad-loop.ogg`, `bgm-07-library-study-warm-loop.ogg`, `bgm-08-night-dam-ambient-loop.ogg`, `bgm-09-monsoon-tension-loop.ogg`, `bgm-10-startup-rising-chord-loop.ogg`, `bgm-11-synchronization-harmonic-loop.ogg`, `bgm-12-credits-outro-calm-loop.ogg` | Musik latar opsional (mute default, hormati a11y) untuk kios museum, mode demo, & video edukasi |
| **64B. 12 Ultra-Subtle Micro-UI Interaction Feedback Tones** | `W5-MUI-001` – `W5-MUI-012` | `apps/web/public/audio/micro-ui/`: `ui-hover-tick-soft.ogg`, `ui-select-component-pop.ogg`, `ui-tab-switch-click.ogg`, `ui-slider-detent-notch.ogg`, `ui-explode-expand-whoosh.ogg`, `ui-explode-collapse-whoosh.ogg`, `ui-isolate-focus-ping.ogg`, `ui-camera-fly-swoosh.ogg`, `ui-search-found-blip.ogg`, `ui-search-empty-thud.ogg`, `ui-copy-formula-chime.ogg`, `ui-reset-defaults-sweep.ogg` | Umpan balik taktil halus (`< 180 ms`) di `AnatomyToolbar`, `HierarchyTree`, `ComponentInspector`, & `ControlDeck` |

---

### KATEGORI 65: 6 Panel Dinding Museum Bilingual A1, 6 Pelat CAD Mekanis A3 & 6 Detail Komponen `.stl` (`18 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **65A. 6 Bilingual Museum Exhibition Wall Panels (`ISO A1` `.pdf`)** | `W5-EXH-001` – `W5-EXH-006` | `docs/media/exhibition-a1/`: `exhibit-a1-01-welcome-denryu-50mw.pdf`, `exhibit-a1-02-inside-gravity-dam.pdf`, `exhibit-a1-03-heart-of-francis-runner.pdf`, `exhibit-a1-04-24pole-electromagnetic-magic.pdf`, `exhibit-a1-05-11kv-to-132kv-grid-journey.pdf`, `exhibit-a1-06-clean-renewable-water-cycle.pdf` | 6 panel galeri pameran sains/museum berurutan (EN + ID) |
| **65B. 6 Detailed Mechanical Assembly CAD Plates (`ISO A3` `.pdf`)** | `W5-CAD-001` – `W5-CAD-006` | `docs/media/cad-plates-a3/`: `plate-a3-01-penstock-anchor-detail.pdf`, `plate-a3-02-spiral-volute-stay-ring.pdf`, `plate-a3-03-francis-runner-labyrinth-seals.pdf`, `plate-a3-04-kingsbury-thrust-bearing-assembly.pdf`, `plate-a3-05-stator-slot-roebel-winding.pdf`, `plate-a3-06-gsu-transformer-buchholz-cooling.pdf` | Modul gambar mesin tingkat lanjut & poster lab |
| **65C. 6 Detail Sub-Component 3D-Printable Models (`.stl`)** | `W5-STP-001` – `W5-STP-006` | `docs/media/3d-print/detail-parts/`: `print-detail-spiral-casing-half.stl`, `print-detail-24pole-rotor-rim.stl`, `print-detail-miv-spherical-valve.stl`, `print-detail-gsu-transformer-3limb.stl`, `print-detail-132kv-lattice-pylon.stl`, `print-detail-surge-tank-cutaway.stl` | Alat peraga fisik meja lab cetak 3D FDM/SLA |

---

### KATEGORI 66: 12 Widget & Kalkulator Interaktif HTML5 Offline Mandiri (`12 file` `.html`)

*Direktori: `docs/media/interactive-widgets/` — 100% self-contained single-file HTML5/CSS/JS tanpa ketergantungan internet/server, dapat langsung dibuka di browser lewat `file://` atau disematkan lewat `<iframe>` di LMS (Moodle/Canvas/Notion).*

| ID Aset | Target File Path | Fungsi Interaktif Offline |
| --- | --- | --- |
| `W5-WGT-001` | `docs/media/interactive-widgets/widget-01-orifice-flow-calculator.html` | Kalkulator interaktif hukum orifis $Q_\text{avail}(H, u_{gv})$ + plot kurva real-time |
| `W5-WGT-002` | `docs/media/interactive-widgets/widget-02-synchronous-speed-pole-explorer.html` | Eksplorator kecepatan sinkron $n_s = 120f/N_p$ (50 Hz vs 60 Hz) + animasi putaran rotor |
| `W5-WGT-003` | `docs/media/interactive-widgets/widget-03-power-cascade-sankey-sandbox.html` | Kalkulator rantai daya $P_h \to P_m \to P_e \to P_\text{del}$ dengan bar rugi langsung |
| `W5-WGT-004` | `docs/media/interactive-widgets/widget-04-francis-bep-cavitation-checker.html` | Pemeriksa zona kavitasi Thoma $\sigma$ & rasio $Q/Q_\text{BEP}$ dengan peringatan otomatis |
| `W5-WGT-005` | `docs/media/interactive-widgets/widget-05-transformer-line-loss-comparator.html` | Pembanding rugi panas saluran $I^2R$ pada 11 kV vs 66 kV vs 132 kV vs 275 kV |
| `W5-WGT-006` | `docs/media/interactive-widgets/widget-06-joukowsky-water-hammer-calc.html` | Kalkulator tekanan lonjakan water hammer $\Delta P = \rho a \Delta v$ & waktu tutup aman |
| `W5-WGT-007` | `docs/media/interactive-widgets/widget-07-annual-energy-revenue-estimator.html` | Estimator produksi GWh/tahun, rumah terlistriki, & penghematan emisi ton CO₂ |
| `W5-WGT-008` | `docs/media/interactive-widgets/widget-08-36-component-flashcard-trainer.html` | Aplikasi latihan kartu hafalan interaktif 36 komponen (flip card + filter subsistem) |
| `W5-WGT-009` | `docs/media/interactive-widgets/widget-09-50-question-self-quiz-runner.html` | Mesin kuis mandiri 50 soal EN/ID dengan umpan balik instan & skor nilai akhir |
| `W5-WGT-010` | `docs/media/interactive-widgets/widget-10-si-unit-hydropower-converter.html` | Konverter satuan PLTA cepat (`m ↔ kPa ↔ bar`, `MW ↔ hp`, `m³/s ↔ cfs`, `MWh ↔ GJ`) |
| `W5-WGT-011` | `docs/media/interactive-widgets/widget-11-synchroscope-timing-trainer.html` | Mini-simulasi melatih ketepatan menutup breaker sinkron 52G tepat di jarum jam 12:00 |
| `W5-WGT-012` | `docs/media/interactive-widgets/widget-12-denryu-offline-asset-gallery.html` | Halaman penjelajah katalog visual offline untuk seluruh 68 kategori aset DENRYU |

---

### KATEGORI 67: 6 Turntable Sub-Sistem Penuh, 4 Klip Waktu-Hari & 4 Klip Section-Cut X/Y/Z (`28 file`: `.webm` + `.gif`)

| Kelompok | Range ID Aset | Daftar File (`docs/media/...`) | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **67A. 6 Full-Subsystem 360° Turntables (`12 file`)** | `W5-STT-001` – `W5-STT-012` | `docs/media/subsystem-turntables/`: `tt-sub-{a-reservoir-dam,b-conveyance,c-turbine,d-generator,e-electrical,f-discharge}.{webm,gif}` | Pratinjau hover kartu portal 6 subsistem di `OverviewPage.tsx:212–249` & slide kuliah |
| **67B. 4 Time-of-Day Lighting Sweeps (`8 file`)** | `W5-TDS-001` – `W5-TDS-008` | `docs/media/tod-showcases/`: `tod-01-dawn-mist-sweep.{webm,gif}`, `tod-02-noon-alpine-sweep.{webm,gif}`, `tod-03-golden-sunset-sweep.{webm,gif}`, `tod-04-night-floodlights-sweep.{webm,gif}` | Demo sistem pencahayaan `StudioLighting.tsx` + HDRI waktu-hari (`Kat. 46B`) |
| **67C. 4 Animated Section-Cut Axis Sweeps (`8 file`)** | `W5-SCT-001` – `W5-SCT-008` | `docs/media/section-cuts/`: `cut-01-axis-x-downstream-sweep.{webm,gif}`, `cut-02-axis-y-elevation-slice.{webm,gif}`, `cut-03-axis-z-longitudinal-bisect.{webm,gif}`, `cut-04-francis-pit-3axis-orbit.{webm,gif}` | Demonstrasi fitur `Section Cut (X/Y/Z)` pada `AnatomyToolbar.tsx:74–111` |

---

### KATEGORI 68: 6 Kartu Persona, 6 Slide Onboarding, 6 Sertifikat Jalur Spesialisasi & 6 Wallpaper Lab (`24 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **68A. 6 Learning Persona Quick-Start Cards (`.svg`)** | `W5-PRS-001` – `W5-PRS-006` | `apps/web/public/images/personas/`: `persona-01-undergrad-engineering-student.svg`, `persona-02-highschool-stem-learner.svg`, `persona-03-plant-trainee-operator.svg`, `persona-04-university-educator-lecturer.svg`, `persona-05-museum-science-visitor.svg`, `persona-06-open-source-developer.svg` | Modal *"Choose Your Learning Path"* di `OverviewPage.tsx` |
| **68B. 6 First-Time User Onboarding Slides (`.svg`)** | `W5-ONB-001` – `W5-ONB-006` | `apps/web/public/images/onboarding/`: `onboard-01-welcome-3d-navigation.svg`, `onboard-02-click-isolate-explode.svg`, `onboard-03-follow-9stage-energy.svg`, `onboard-04-run-scenarios-a-to-f.svg`, `onboard-05-verify-rust-python-parity.svg`, `onboard-06-keyboard-a11y-offline.svg` | Tur interaktif pertama kali (`AppShell.tsx` / tombol *Quick Tour*) |
| **68C. 6 Specialty Track Completion Certificates (`.svg`)** | `W5-CRT-001` – `W5-CRT-006` | `apps/web/public/images/certificates-tracks/`: `cert-track-anatomy-master-{en,id}.svg`, `cert-track-simulator-operator-{en,id}.svg`, `cert-track-engineering-analyst-{en,id}.svg` | Hadiah cetak saat menuntaskan jalur Anatomy, Simulator, atau Insights |
| **68D. 6 High-Res Desktop Classroom & Lab Wallpapers (`1600×900` `.png`)** | `W5-WLP-001` – `W5-WLP-006` | `docs/media/wallpapers/`: `wallpaper-01-denryu-blueprint-dark.png`, `wallpaper-02-francis-runner-hero.png`, `wallpaper-03-24pole-generator-gold.png`, `wallpaper-04-gravity-dam-twilight.png`, `wallpaper-05-scada-control-room.png`, `wallpaper-06-50mw-equations-poster.png` | Latar komputer ruang lab kampus, proyektor tunggu kelas, & komunitas |

---

## 4. Matriks Pemasangan Cepat Berdasarkan Modul Codebase

| Modul Codebase DENRYU | Aset Gelombang 5 yang Dipasang di Sana |
| --- | --- |
| `apps/web/src/features/plant-anatomy/ComponentInspector.tsx` | **Tab `Parameters` (`L267–318`):** 36 `param-*.svg` (`Kat. 57A`). **Tab `Overview` (`L100–107`):** 36 `edu-*.svg` (`Kat. 58A`). **Header Audio:** 36 audio komponen `ja` (`Kat. 60A`) |
| `apps/web/src/features/plant-anatomy/HierarchyTree.tsx` | 36 micro-thumbnails `tree-*.webp` (`Kat. 59A`) & micro-UI audio (`Kat. 64B`) |
| `apps/web/src/components/PlantSchematic2DFallback.tsx` | 36 hotspot popover cards `pop-*.svg` (`Kat. 59B`) |
| `apps/web/src/components-3d/PlantScene.tsx`, `SubA`–`SubF` & `FlowVisualizers.tsx` | 36 `CAD-Clay` GLB (`Kat. 55A`), 12 kitbash GLB (`Kat. 55B`), 8 sensor SCADA 3D (`Kat. 55C`), 8 PBR-w5 + 12 masks + 8 ramps (`Kat. 56`), 12 GLSL shader w5 + 8 presets (`Kat. 62`) |
| `apps/web/src/features/library/TechnicalLibraryPage.tsx` & `OverviewPage.tsx` | 6 SI unit cards (`Kat. 57B`), 16 sustainability/LCA/LCOE/ICOLD infographics (`Kat. 61`), 6 persona cards & 6 onboarding slides (`Kat. 68A–B`), 6 subsystem turntables (`Kat. 67A`) |
| `apps/web/src/features/energy-journey/EnergyJourneyPage.tsx` | 9 bilingual stage cards (`Kat. 58B`), 72 audio+VTT Mandarin/Korea/Portugis/Arab (`Kat. 60B–E`) |
| `apps/web/src/features/simulator/ControlDeck.tsx` & `AppShell.tsx` | 6 input validation cards (`Kat. 57C`), 4 kamus UI JSON `zh/ko/pt/ar` (`Kat. 60F`), 12 micro-UI tones + 12 ambient soundscapes (`Kat. 64`), 6 specialty certificates (`Kat. 68C`) |
| `apps/api/` & `docs/media/` | 10 OpenAPI/Postman/payload JSONs + 8 benchmark SVGs (`Kat. 63`), 6 panel museum A1 + 6 CAD A3 + 6 detail STL (`Kat. 65`), 12 widget kalkulator HTML5 offline (`Kat. 66`), 28 klip video (`Kat. 67`), 6 wallpaper lab (`Kat. 68D`) |

---

## 5. Urutan Prioritas Produksi Gelombang 5 (`W5-P0` → `W5-P3`)

1. **`W5-P0` (Penuntasan 7/7 Tab Inspector, Sidebar Tree, 2D Popovers & SI/Validation — `165 file`):**
   - `Kat. 57` (`48`): 36 Parameter Cards + 6 SI Unit Cards + 6 Input Validation Cards.
   - `Kat. 58` (`45`): 36 Educational Comparison Cards + 9 Bilingual Stage Cards.
   - `Kat. 59` (`72`): 36 `HierarchyTree` Micro-Thumbs (`.webp`) + 36 `2D Fallback` Hotspot Popovers (`.svg`).
2. **`W5-P1` (3D Clay/Kitbash/Sensors, PBR/Masks/Ramps, GLSL Shaders & Onboarding/Personas — `144 file`):**
   - `Kat. 55` (`56`): 36 CAD-Clay GLBs + 12 Kitbash GLBs + 8 Sensor Probe GLBs.
   - `Kat. 56` (`44`): 8 PBR-w5 Sets (`24`) + 12 Weathering Masks + 8 Colormap Ramps.
   - `Kat. 62` (`20`): 12 GLSL Shaders + 8 Shader Preset JSONs.
   - `Kat. 68` (`24`): 6 Personas + 6 Onboarding Slides + 6 Track Certificates + 6 Lab Wallpapers.
3. **`W5-P2` (Ekspansi 10 Bahasa Global, Keberlanjutan LCA/LCOE, API/Benchmarks & Soundscapes — `170 file`):**
   - `Kat. 60` (`112`): 36 JA Component Audio + `zh/ko/pt/ar` Stage VO & VTT (`72`) + 4 Global UI JSONs.
   - `Kat. 61` (`16`): 16 Sustainability, Carbon LCA, LCOE, Ecology & ICOLD Infographics.
   - `Kat. 63` (`18`): 10 FastAPI/OpenAPI/Postman JSONs + 8 Performance Benchmark SVGs.
   - `Kat. 64` (`24`): 12 Generative Ambient Soundscapes + 12 Micro-UI Feedback Tones (`.ogg`).
4. **`W5-P3` (Panel Museum A1, Pelat CAD A3, Detail STL, 12 Widget HTML5 Offline & 28 Klip Video — `58 file`):**
   - `Kat. 65` (`18`): 6 Museum Exhibition A1 PDFs + 6 Mechanical CAD A3 PDFs + 6 Detail Component STLs.
   - `Kat. 66` (`12`): 12 Self-Contained Offline HTML5 Interactive Calculators/Trainers.
   - `Kat. 67` (`28`): 6 Subsystem Turntables + 4 Time-of-Day Sweeps + 4 Section-Cut Sweeps (`.webm` + `.gif`).

---

## 6. Checklist Validasi Kualitas Sebelum Pemasangan

- [ ] **Zero-Overlap Audit:** Seluruh 537 path file Gelombang 5 diverifikasi 0% tabrakan terhadap 1.963 file Gelombang 1–4 (total gabungan tepat **`2.500` file**).
- [ ] **7/7 Inspector Tab Coverage:** Seluruh 36 komponen kini terverifikasi punya visual pada 100% tab `ComponentInspector.tsx` (`Overview`, `Principle`, `Construction`, `Operation`, `Relations`, `Parameters`, `Failure & Maint.`).
- [ ] **10-Language & RTL Integrity:** Seluruh audio `ja/zh/ko/pt/ar` `-16 LUFS`, WebVTT valid W3C, dan `ui-strings-ar.json` menyertakan `"dir": "rtl"`.
- [ ] **Offline HTML5 & API Contract Validation:** Seluruh 12 widget `.html` bebas CDN eksternal (100% offline `file://`), seluruh JSON/OpenAPI/Postman valid skema, dan seluruh `.glb`/`.stl`/`.glsl`/`.svg`/`.pdf`/`.webm`/`.gif`/`.ogg` lolos pemeriksaan integritas penuh.
- [ ] **License & Source Code Boundary:** Seluruh aset baru dicatat di `assets/ASSET_LICENSE_LOG.md` saat diproduksi, dan kode sumber aplikasi tetap 100% tidak tersentuh.
