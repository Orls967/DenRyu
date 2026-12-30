# DENRYU — Katalog Ekspansi Aset Gelombang 4 (Ultra Expansion) & Petunjuk Pemasangan Lengkap

> **Dokumen ini adalah panduan ekspansi Gelombang 4 (Wave 4 — Ultra Expansion)** yang memetakan **546 file aset tambahan baru** lintas **14 kategori baru (Kategori 41 – Kategori 54)** untuk proyek **DENRYU — Power Plant Anatomy & Energy Systems Explorer** (`denryu-hydro-unit-01`, PLTA konvensional Francis 50 MW / 24-kutub / 50 Hz) dengan **0% duplikasi** terhadap **1.417 file aset** yang telah selesai diproduksi dan tervalidasi pada Gelombang 1 (`467 file`, Kat 1–12), Gelombang 2 (`484 file`, Kat 13–26), dan Gelombang 3 (`466 file`, Kat 27–40).
>
> **Status & Batasan Dokumen:** Hanya analisis codebase, spesifikasi daftar aset, dan petunjuk lokasi pemasangan. Tidak ada file aset biner Gelombang 4 yang dibuat pada tahap ini, dan **tidak ada satu pun kode aplikasi** (`apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, `data/`) yang diubah.

---

## 1. Ringkasan Eksekutif & Jaminan Zero-Overlap

| Gelombang | Cakupan Kategori | Dokumen Panduan | Jumlah File | Status |
| --- | --- | --- | ---: | --- |
| **Gelombang 1** | Kategori 1 – Kategori 12 | [`ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`](./ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) | **467 file** | Selesai & tervalidasi (`78.70 MB`) |
| **Gelombang 2** | Kategori 13 – Kategori 26 | [`ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md) | **484 file** | Selesai & tervalidasi (`58.44 MB`) |
| **Gelombang 3** | Kategori 27 – Kategori 40 | [`ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md) | **466 file** | Selesai & tervalidasi (`42.96 MB`) |
| **Gelombang 4 (Dokumen Ini)** | **Kategori 41 – Kategori 54** | **`ASSET_CATALOG_WAVE4_ULTRA_EXPANSION_GUIDE.md`** | **546 file** | Terpetakan 100% — siap diproduksi |
| **TOTAL EKOSISTEM DENRYU** | **54 Kategori Aset Lengkap** | **4 Dokumen Katalog Modular** | **1.963 file** | 0% tumpang tindih path/konsep |

### Tabel Rekapitulasi 14 Kategori Baru Gelombang 4 (Kategori 41 – Kategori 54)

| No | Kategori Ekspansi (Gelombang 4) | Direktori Target Utama (Baru — 0% Overlap) | Jumlah File | Prioritas |
| :---: | --- | --- | ---: | :---: |
| **41** | Ekspansi Model 3D Tahap 4 (36 Komponen `LOD2` Ultra-Lite, 10 Peralatan Overhaul/Inspeksi 3D & 8 Konteks DAS/Lingkungan PLTA) | `apps/web/public/models/{lod2,tooling,site-context}/` | **54** | W4-P0 / W4-P1 |
| **42** | Paket Spatial AR / WebXR & Tabletop Quick-Look (6 Diorama AR Terkalibrasi, 6 Kartu Fiducial Cetak & 6 Manifest Hotspot WebXR) | `apps/web/public/models/ar/`, `apps/web/public/images/ar-markers/`, `apps/web/public/data-packs/ar/` | **18** | W4-P1 |
| **43** | 36 Diagram Peta Relasi Upstream/Downstream Per Komponen (`relationships.json`) & 12 Thumbnail Pratinjau Preset Kamera 3D (`presets.ts`) | `apps/web/public/images/{relations,cameras}/` | **48** | W4-P0 |
| **44** | Paket Ruang Kontrol SCADA / ISA-101 HMI Mimic Panels (6), 16 Ubin Annunciator Alarm IEC & 12 Panduan Baca Grafik/KPI Simulator | `apps/web/public/images/{scada,annunciators,chart-guides}/` | **34** | W4-P0 / W4-P1 |
| **45** | Ekspansi Lokalisasi Audio & UI Tahap 4 (36 Audio Komponen `id`, Stage VO+VTT `fr` Prancis & `de` Jerman, 18 Audio Glosarium `en`/`id` & 6 Kamus UI JSON) | `apps/web/public/audio/{components/id,voiceover/{fr,de},captions/{fr,de},glossary/{en,id}}/`, `apps/web/public/i18n/` | **96** | W4-P2 |
| **46** | Paket Lingkungan Musiman & Pencahayaan Sinematis (6 Set PBR Alam Baru, 6 Skybox/HDRI Waktu-Hari, 8 Baked Lightmaps & 6 Light Projection Cookies) | `apps/web/public/textures/{pbr-env,lightmaps,cookies}/`, `apps/web/public/env/time-of-day/` | **44** | W4-P1 |
| **47** | 36 Diagram Lapisan Konstruksi & Material Per Komponen (`Inspector` Tab `Construction`) + 12 Kartu Spesifikasi Metalurgi/Dielektrik | `apps/web/public/images/{construction,materials-spec}/` | **48** | W4-P0 |
| **48** | 36 Diagram Siklus Mekanisme Operasi Per Komponen (`Inspector` Tab `Operation`) + 8 Diagram Alir SOP Ruang Kontrol PLTA | `apps/web/public/images/{operation,sop}/` | **44** | W4-P0 |
| **49** | Paket Mikro-Animasi Web Ringan (12 `Lottie JSON` Vektor & 12 Live Animated CSS/SMIL SVG Patuh `prefers-reduced-motion`) | `apps/web/public/animations/{lottie,svg-live}/` | **24** | W4-P1 |
| **50** | Dataset Transient & Hidrologi Lanjutan (6 CSV), 6 Jupyter Notebooks (`.ipynb`), 6 Bank Soal LMS (`Moodle XML/QTI/GIFT`), 6 Konfigurasi PLTA Multi-Tipe & 6 Test Fixtures | `docs/media/{datasets-adv,notebooks,lms,test-fixtures}/`, `apps/web/public/data-packs/plants/` | **30** | W4-P2 |
| **51** | Paket Audio Spasial 3D (`PositionalAudio` 10 Titik Sumber), 6 Ambience Cuaca Lembah & 8 Nada Alarm Terjenjang ISA-18.2 (`.ogg` Opus) | `apps/web/public/audio/{spatial-3d,weather,alarms}/` | **24** | W4-P2 |
| **52** | Paket Fisik & Koleksi Kelas (8 Buku Saku/Kartu Kuartet/Boardgame/Paket Ujian PDF, 8 Blok Cetak 3D Mini-PLTA Modular `.stl` & 8 Pola Laser-Cut Akrilik `.svg`) | `docs/media/curriculum/kits/`, `docs/media/3d-print/modular-plant/`, `docs/media/laser-cut/` | **24** | W4-P3 |
| **53** | Paket Video Presentasi Lanjutan (6 Video Vertikal `9:16` Shorts + Poster, 6 Klip Split-Screen Pembanding & 4 Demo Walkthrough Fitur UI) | `docs/media/{shorts,comparisons,feature-demos}/` | **32** | W4-P3 |
| **54** | Ekosistem Developer, PWA Store Mockups, 6 Peta Arsitektur Codebase, 8 W3C Design System Tokens/Specs & 6 Paket Komunitas/Konferensi | `docs/media/{store-assets,dev-arch,design-system,community}/` | **26** | W4-P3 |
| | **TOTAL ASET EKSPANSI GELOMBANG 4** | | **546 file** | |

---

## 2. Landasan Audit Codebase Gelombang 4

Audit lanjutan terhadap seluruh modul React, store Zustand, data kanonik JSON, serta struktur Rust/FastAPI mengungkap 7 celah konkret yang belum tersentuh di Gelombang 1–3:

1. **Celah 3 Tab Kosong di `ComponentInspector.tsx:150–265`:** Dari 7 tab inspector komponen (`Overview`, `Principle`, `Construction`, `Operation`, `Relations`, `Parameters`, `Failure & Maint.`), Gelombang 1–3 sudah mengisi `Overview`, `Principle`, `Parameters`, dan `Failure & Maint.`, namun **3 tab penting masih 100% teks polos**:
   - Tab `Construction` (`L150–175`) belum memiliki 36 diagram lapisan konstruksi/material & kartu metalurgi → ditutup **Kategori 47**.
   - Tab `Operation` (`L177–192`) belum memiliki 36 diagram siklus operasi per komponen & SOP operator → ditutup **Kategori 48**.
   - Tab `Relations` (`L194–265`) memanggil `getComponentNeighbors(comp.id)` dari `relationships.json` namun belum punya 36 peta ego-network visual `Upstream → Component → Downstream` → ditutup **Kategori 43A**.
2. **Dropdown Kamera Polos di `AnatomyToolbar.tsx:44–55` & `presets.ts:8–81`:** Ke-12 `CAMERA_PRESETS` belum punya thumbnail pratinjau visual 3D hasil render koordinat aktual `[position, target]` → ditutup **Kategori 43B**.
3. **Ketiadaan `LOD2` Mobile/AR & Pencahayaan Waktu-Hari di `StudioLighting.tsx:1–26`:** `PlantScene.tsx` belum memiliki 36 komponen ultra-ringan `LOD2` (`< 200 tris`) untuk smartphone/WebXR, diorama AR tabletop, baked lightmap/cookie gobo, maupun HDRI siklus waktu-hari/cuaca → ditutup **Kategori 41, 42, & 46**.
4. **Ketiadaan Layar SCADA Industri & Panduan Baca Grafik di `SimulationCharts.tsx:68–219`:** Ke-4 grafik Recharts (`Cascade`, `Efficiency Curve`, `Load Balance`, `Dispatch Timeline`) & 6 kartu KPI belum punya panduan baca visual, layar mimik SCADA ISA-101, maupun annunciator alarm 16-jendela → ditutup **Kategori 44**.
5. **Ketiadaan Audio Komponen Bahasa Indonesia, Bahasa Standar IEC (`fr`/`de`) & Kamus UI JSON:** 36 audio brief komponen Gelombang 3 baru berbahasa Inggris (`en`); 9 istilah di `glossary-and-refs.json` belum punya audio baca; dan antarmuka belum punya kamus JSON 6 bahasa (`en/id/ja/es/fr/de`) maupun audio posisional 3D & alarm ISA-18.2 → ditutup **Kategori 45 & 51**.
6. **Ketiadaan Mikro-Animasi Zero-WebGL (`prefers-reduced-motion`) & Paket LMS/Jupyter:** `uiStore.ts` mendukung `reducedMotion`, sehingga animasi Lottie/CSS-SVG ringan (`< 15 KB`) + notebook Jupyter `.ipynb` + bank soal Moodle XML/QTI/GIFT akan langsung mendongkrak adopsi kampus → ditutup **Kategori 49 & 50**.
7. **Ketiadaan Alat Peraga Modular/Laser-Cut, Video Vertikal `9:16` & Token Design System W3C:** Untuk pameran museum, media sosial edukasi sains vertikal, publikasi PWA Store, dan kontributor open-source → ditutup **Kategori 52, 53, & 54**.

---

## 3. Daftar Lengkap 546 Aset Gelombang 4 & Petunjuk Pemasangan

---

### KATEGORI 41: Ekspansi Model 3D Tahap 4 — 36 Komponen `LOD2` Ultra-Lite, 10 Peralatan Overhaul & 8 Konteks DAS (`54 file` `.glb`)

*Format: glTF 2.0 binary (`.glb`), `+Y Up / +X Downstream`, skala `1 unit = 1 m`.*

#### 41A. 36 Ultra-Lite `LOD2` Mobile / Tablet / WebXR Component Models (`apps/web/public/models/lod2/`)

| Range ID Aset | Pola Path (`apps/web/public/models/lod2/<componentId>-lod2.glb`) | Spesifikasi Geometris | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-LOD2-001` – `W4-LOD2-036` | `comp-reservoir-lod2.glb` … `comp-downstream-channel-lod2.glb` (lengkap **36/36 komponen kanonik** dari `components.json`) | `< 200 tris`, `< 6 KB` per komponen, `extras.componentId` & `extras.lodLevel = 2` terkalibrasi penuh untuk GPU mobile/WebXR & preview mini | `plantModelLoader.ts`, `PlantScene.tsx` (auto-switch saat layar `< 768 px` atau FPS drop) & mini-3D di `GenerationSimulatorPage.tsx` |

#### 41B. 10 Maintenance, Overhaul & Inspection 3D Tooling Assemblies (`apps/web/public/models/tooling/`)

| ID Aset | Target File Path | Deskripsi Peralatan 3D (`isDecorative: true`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-TOL-001` | `apps/web/public/models/tooling/tool-hydraulic-shaft-bolt-tensioner.glb` | Set tensioner baut hidrolik melingkar untuk pengencangan kopling poros utama | `SubCTurbine.tsx` / `ComponentInspector` (`comp-main-shaft` tab `Failure & Maint.`) |
| `W4-TOL-002` | `apps/web/public/models/tooling/tool-rotor-spider-lifting-beam.glb` | Balok angkat baja beban 180 ton khusus pengangkatan rotor 24-kutub oleh overhead crane | `Powerhouse.tsx` (digantung pada `anim-overhead-crane-rotor-lift.glb`) |
| `W4-TOL-003` | `apps/web/public/models/tooling/tool-ultrasonic-penstock-thickness-rig.glb` | Crawler magnetik & probe ultrasonik pengukur ketebalan korosi dinding pipa pesat | `SubBConveyance.tsx` (`comp-penstock` inspeksi berkala) |
| `W4-TOL-004` | `apps/web/public/models/tooling/tool-francis-blade-borescope-camera.glb` | Kabel fiber-optik kamera borescope + monitor lapangan inspeksi pitting kavitasi sudu | `SubCTurbine.tsx` (`comp-runner-blades` mode `blade_inspection`) |
| `W4-TOL-005` | `apps/web/public/models/tooling/tool-stoplog-grapple-lifting-beam.glb` | Balok pengait otomatis pengangkat balok stoplog di jalur rel tailrace | `SubFDischarge.tsx` (`comp-draft-tube-outlet` mode dewatering) |
| `W4-TOL-006` | `apps/web/public/models/tooling/tool-transformer-dga-oil-sampling-kit.glb` | Tas instrumen pengambilan sampel minyak Dissolved Gas Analysis (DGA) & jarum kaca | `SubEElectrical.tsx` (`comp-step-up-transformer` area perawatan) |
| `W4-TOL-007` | `apps/web/public/models/tooling/tool-laser-shaft-alignment-rig.glb` | Pemancar & detektor laser plumb-line pengecek runout dan kelurusan poros vertikal | `SubDGenerator.tsx` (`comp-main-shaft`, `comp-bearings`) |
| `W4-TOL-008` | `apps/web/public/models/tooling/tool-wicket-gate-torque-multiplier.glb` | Kunci momen hidrolik perawatan sambungan tuas & shear pin 20 guide vanes | `SubCTurbine.tsx` (`comp-guide-vanes`) |
| `W4-TOL-009` | `apps/web/public/models/tooling/tool-generator-airgap-feeler-jig.glb` | Sensor probe celah udara kapasitif pengukur eksentrisitas celah 24 mm rotor–stator | `SubDGenerator.tsx` (`comp-rotor`, `comp-stator`) |
| `W4-TOL-010` | `apps/web/public/models/tooling/tool-sf6-gas-recovery-service-cart.glb` | Kereta vakum pemulihan & pemurnian gas isolasi SF₆ gardu induk 132 kV | `SubEElectrical.tsx` (`comp-switchyard`) |

#### 41C. 8 Watershed Hydrology & Environmental Site Context Meshes (`apps/web/public/models/site-context/`)

| ID Aset | Target File Path | Deskripsi Konteks Situs PLTA (`isDecorative: true`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-SIT-001` | `apps/web/public/models/site-context/site-ecological-fish-ladder.glb` | Tangga ikan bertingkat (vertical-slot fishway) di sisi tebing bendungan untuk migrasi fauna sungai | `SubAReservoirDam.tsx` (sisi `+Z` tepi bendungan, edukasi ekologi DAS) |
| `W4-SIT-002` | `apps/web/public/models/site-context/site-hydromet-rainfall-station.glb` | Stasiun telemetri curah hujan & elevasi muka air waduk bertenaga panel surya | `SubAReservoirDam.tsx` (tepi hulu reservoir) |
| `W4-SIT-003` | `apps/web/public/models/site-context/site-access-road-service-bridge.glb` | Jalan akses beraspal + jembatan truk angkut trafo berat melintasi kanal tailrace | `SubFDischarge.tsx` & `Powerhouse.tsx` |
| `W4-SIT-004` | `apps/web/public/models/site-context/site-switchyard-control-building.glb` | Gedung relai & ruang kontrol SCADA samping gardu induk 132 kV | `SubEElectrical.tsx` (sebelah `comp-switchyard`) |
| `W4-SIT-005` | `apps/web/public/models/site-context/site-tailrace-staff-gauge-pier.glb` | Dermaga kecil pengukur elevasi air hilir (`TWL -5.5 m`) & pelampung pengaman arus | `SubFDischarge.tsx` (`comp-tailrace`) |
| `W4-SIT-006` | `apps/web/public/models/site-context/site-canyon-rockfall-catch-net.glb` | Jaring baja penahan longsor batu pada lereng jurang di atas powerhouse & penstock | `SubBConveyance.tsx` / `env-valley-gorge-terrain.glb` |
| `W4-SIT-007` | `apps/web/public/models/site-context/site-upstream-sediment-check-weir.glb` | Bendung penangkap sedimen kasar (sabo check dam) di hulu waduk | `SubAReservoirDam.tsx` (`comp-reservoir` ujung `-X`) |
| `W4-SIT-008` | `apps/web/public/models/site-context/site-service-yard-helipad.glb` | Lapangan parkir servis, area bongkar-muat & helipad darurat PLTA pegunungan | `PlantScene.tsx` (pinggir plinth hilir `+X/+Z`) |

---

### KATEGORI 42: Paket Spatial AR / WebXR & Tabletop Quick-Look (`18 file`)

#### 42A. 6 AR-Calibrated Tabletop Mini-Dioramas (`apps/web/public/models/ar/`, `.glb` `< 1.5 MB`, origin di alas `Y = 0`)

| ID Aset | Target File Path | Skala Meja & Konten AR | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-AR-001` | `apps/web/public/models/ar/ar-tabletop-full-plant-1-150.glb` | Diorama lengkap DENRYU Unit 01 ukuran meja `~0.65 m` siap `<model-viewer ar>` | `OverviewPage.tsx` (tombol *"View on Your Desk in AR"*) |
| `W4-AR-002` | `apps/web/public/models/ar/ar-tabletop-francis-cutaway-1-15.glb` | Potongan turbin Francis + 15 sudu + 20 wicket gate ukuran meja `~0.35 m` | `PlantAnatomyPage.tsx` (`comp-runner` AR inspection) |
| `W4-AR-003` | `apps/web/public/models/ar/ar-tabletop-generator-24pole-1-20.glb` | Potongan generator sinkron 24-kutub + stator tembaga ukuran meja `~0.42 m` | `PlantAnatomyPage.tsx` (`comp-rotor` / `comp-stator`) |
| `W4-AR-004` | `apps/web/public/models/ar/ar-tabletop-dam-spillway-1-200.glb` | Bendungan gravitasi + 3 pintu radial spillway + kolam olak ukuran meja `~0.45 m` | `PlantAnatomyPage.tsx` (`comp-dam`, `comp-spillway`) |
| `W4-AR-005` | `apps/web/public/models/ar/ar-tabletop-gsu-transformer-1-15.glb` | Potongan trafo 60 MVA 11/132 kV inti 3-kaki + bushing ukuran meja `~0.38 m` | `PlantAnatomyPage.tsx` (`comp-step-up-transformer`) |
| `W4-AR-006` | `apps/web/public/models/ar/ar-tabletop-turbine-trio-1-20.glb` | Panggung meja pembanding 3 runner berdampingan (Pelton · Francis · Kaplan) | `TechnicalLibraryPage.tsx` |

#### 42B. 6 Printable Classroom AR Fiducial Marker Cards (`apps/web/public/images/ar-markers/`, `1024×1024` `.png`)

| Range ID Aset | Daftar 6 File (`apps/web/public/images/ar-markers/...`) | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- |
| `W4-ARM-001` – `W4-ARM-006` | `marker-ar-sub-a-reservoir-dam.png`, `marker-ar-sub-b-conveyance.png`, `marker-ar-sub-c-francis-turbine.png`, `marker-ar-sub-d-generator.png`, `marker-ar-sub-e-electrical-grid.png`, `marker-ar-sub-f-discharge.png` | Kartu fiducial berpola kontras tinggi cetak kelas untuk memicu AR per subsistem A–F via kamera ponsel (WebXR/MindAR) |

#### 42C. 6 WebXR Spatial Hotspot & Scale Manifests (`apps/web/public/data-packs/ar/`, `.json`)

| Range ID Aset | Daftar 6 File (`apps/web/public/data-packs/ar/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-ARJ-001` – `W4-ARJ-006` | `ar-manifest-full-plant.json`, `ar-manifest-francis-cutaway.json`, `ar-manifest-generator-24pole.json`, `ar-manifest-dam-spillway.json`, `ar-manifest-gsu-transformer.json`, `ar-manifest-turbine-trio.json` | Metadata koordinat `slot="hotspot-*"` `<model-viewer>`, dimensi fisik cm, & instruksi penempatan bidang datar |

---

### KATEGORI 43: 36 Peta Relasi Per Komponen (`relationships.json`) & 12 Thumbnail Pratinjau Kamera 3D (`presets.ts`) (`48 file`)

#### 43A. 36 Component Upstream/Downstream Relationship Ego-Maps (`apps/web/public/images/relations/`, `720×340` `.svg`)

| Range ID Aset | Pola Path (`apps/web/public/images/relations/rel-map-<componentId>.svg`) | Konten Khusus | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-REL-001` – `W4-REL-036` | `rel-map-comp-reservoir.svg` … `rel-map-comp-downstream-channel.svg` (**36/36 komponen kanonik**) | Diagram ego-network lokal (`Upstream Inputs → [Selected Node] → Downstream Outputs`) dihitung langsung dari `data/component-metadata/relationships.json` dengan warna panah per `kind` (`hydraulic_flow`, `mechanical_coupling`, `electromagnetic`, `electrical_power`, `structural_support`, `thermal_cooling`) | `ComponentInspector.tsx:194–265` (tepat di puncak tab `Relations` di atas daftar tombol navigasi!) |

#### 43B. 12 Live-Rendered 3D Camera Preset Preview Thumbnails (`apps/web/public/images/cameras/`, `480×270` `.webp`)

| ID Aset | Target File Path | Kunci Preset di `presets.ts:8–81` | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-CAM-001` | `apps/web/public/images/cameras/cam-preview-full-plant.webp` | `cam-preset-full-plant` | `AnatomyToolbar.tsx:44–55` (Visual Camera Grid/Popover) |
| `W4-CAM-002` | `apps/web/public/images/cameras/cam-preview-overview-hero.webp` | `cam-preset-overview-hero` | `OverviewPage.tsx` (poster frame cepat sebelum WebGL siap) |
| `W4-CAM-003` | `apps/web/public/images/cameras/cam-preview-dam-overview.webp` | `cam-preset-dam-overview` | `AnatomyToolbar.tsx` & `EnergyJourneyPage` Stage 01 |
| `W4-CAM-004` | `apps/web/public/images/cameras/cam-preview-intake-submerged.webp` | `cam-preset-intake-submerged` | `EnergyJourneyPage` Stage 02 |
| `W4-CAM-005` | `apps/web/public/images/cameras/cam-preview-conveyance-profile.webp` | `cam-preset-conveyance-profile` | `AnatomyToolbar.tsx` & Stage 03 |
| `W4-CAM-006` | `apps/web/public/images/cameras/cam-preview-turbine-cutaway.webp` | `cam-preset-turbine-cutaway` | `AnatomyToolbar.tsx` & Stage 04 |
| `W4-CAM-007` | `apps/web/public/images/cameras/cam-preview-blade-inspection.webp` | `cam-preset-blade-inspection` | `AnatomyToolbar.tsx` (`blade_inspection` tooltip) |
| `W4-CAM-008` | `apps/web/public/images/cameras/cam-preview-shaft-coupling.webp` | `cam-preset-shaft-coupling` | `EnergyJourneyPage` Stage 05 |
| `W4-CAM-009` | `apps/web/public/images/cameras/cam-preview-generator-hall.webp` | `cam-preset-generator-hall` | `AnatomyToolbar.tsx` & Stage 06 |
| `W4-CAM-010` | `apps/web/public/images/cameras/cam-preview-transformer-bay.webp` | `cam-preset-transformer-bay` | `EnergyJourneyPage` Stage 07 |
| `W4-CAM-011` | `apps/web/public/images/cameras/cam-preview-switchyard-grid.webp` | `cam-preset-switchyard-grid` | `AnatomyToolbar.tsx` & Stage 08 |
| `W4-CAM-012` | `apps/web/public/images/cameras/cam-preview-tailrace-exit.webp` | `cam-preset-tailrace-exit` | `AnatomyToolbar.tsx` & Stage 09 |

---

### KATEGORI 44: Paket Ruang Kontrol SCADA / ISA-101 HMI Mimics, 16 Annunciator Tiles & 12 Chart/KPI Guides (`34 file` `.svg`)

#### 44A. 6 High-Performance SCADA / ISA-101 Control-Room Mimic Screens (`apps/web/public/images/scada/`, `960×540` `.svg`)

| ID Aset | Target File Path | Konten Layar Mimik SCADA | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-HMI-001` | `apps/web/public/images/scada/hmi-01-unit-overview-mimic.svg` | Layar mimik utama Unit 01 berstandar ISA-101 (latar abu rendah saturasi, alarm sorot warna, aliran daya real-time) | `GenerationSimulatorPage.tsx` (mode tampilan *"SCADA Mimic View"*) |
| `W4-HMI-002` | `apps/web/public/images/scada/hmi-02-hydraulic-governor-mimic.svg` | Layar kendali governor elektro-hidrolik: bukaan 20 wicket gate, tekanan oli HPU 63 bar, posisi MIV & elevasi surge tank | `GenerationSimulatorPage.tsx` & `ComponentInspector` (`comp-guide-vanes`) |
| `W4-HMI-003` | `apps/web/public/images/scada/hmi-03-generator-avr-thermal-mimic.svg` | Layar generator 60 MVA: suhu RTD stator/bantalan, arus medan DC AVR, PF 0.85, dan 5 radiator pendingin | `GenerationSimulatorPage.tsx` & `SubDGenerator` |
| `W4-HMI-004` | `apps/web/public/images/scada/hmi-04-switchyard-132kv-bus-mimic.svg` | Layar switchyard 132 kV interaktif: status breaker 52G/52L, disconnector 89, sakelar pentanahan & status gas SF₆ | `ComponentInspector` (`comp-switchyard`, `comp-circuit-breaker`) |
| `W4-HMI-005` | `apps/web/public/images/scada/hmi-05-alarm-annunciator-16window.svg` | Papan annunciator ruang kontrol 4×4 jendela alarm terpadu lengkap kode warna ISA-18.2 | `GenerationSimulatorPage.tsx` (panel alarm lanjutan) |
| `W4-HMI-006` | `apps/web/public/images/scada/hmi-06-startup-sync-sequence-checklist.svg` | Panel langkah otomatis *Start-Up Permissives* (Oil Lift ON → MIV Open → Speed 250 rpm → AVR Exciting → Sync 25 Close) | `GenerationSimulatorPage.tsx` (saat `operatingCondition === 'startup'`) |

#### 44B. 16 Individual IEC/ISA Control-Room Alarm Annunciator Tiles (`apps/web/public/images/annunciators/`, `220×110` `.svg`)

| Range ID Aset | Daftar 16 File (`apps/web/public/images/annunciators/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-ANN-001` – `W4-ANN-008` | `ann-gov-oil-pressure-low.svg`, `ann-thrust-bearing-high-temp.svg`, `ann-stator-winding-hot.svg`, `ann-buchholz-gas-trip.svg`, `ann-ansi-32-reverse-power.svg`, `ann-ansi-87g-gen-diff.svg`, `ann-ansi-87t-xfmr-diff.svg`, `ann-sf6-gas-low-pressure.svg` | Panel annunciator modular di `GenerationSimulatorPage.tsx` & bahan ajar proteksi `TechnicalLibraryPage.tsx` |
| `W4-ANN-009` – `W4-ANN-016` | `ann-cavitation-vortex-rope.svg`, `ann-overspeed-140-trip.svg`, `ann-exciter-field-loss.svg`, `ann-penstock-low-pressure.svg`, `ann-miv-fail-to-close.svg`, `ann-headwater-flood-alert.svg`, `ann-tailwater-high-level.svg`, `ann-sync-check-25-ready.svg` | Pemetaan visual alarm fisik ruang kontrol yang melengkapi 8 `WarningCode` simulator |

#### 44C. 12 Simulator Chart & KPI Reading Guide Overlays (`apps/web/public/images/chart-guides/`, `.svg`)

| Range ID Aset | Daftar 12 File (`apps/web/public/images/chart-guides/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-CGD-001` – `W4-CGD-004` | `chart-guide-power-cascade.svg`, `chart-guide-francis-efficiency-curve.svg`, `chart-guide-load-vs-generation.svg`, `chart-guide-dispatch-timeline.svg` | Tombol bantuan `?` (*"How to read this chart"*) di header 4 panel `SimulationCharts.tsx:68–219`! |
| `W4-CGD-005` – `W4-CGD-012` | `kpi-guide-hydraulic-input.svg`, `kpi-guide-shaft-mechanical.svg`, `kpi-guide-electrical-generated.svg`, `kpi-guide-grid-delivered.svg`, `kpi-guide-torque-and-speed.svg`, `kpi-guide-cumulative-energy.svg`, `kpi-guide-conversion-losses.svg`, `kpi-guide-reserve-vs-deficit.svg` | Popover/tooltip edukasi di 6 kartu KPI utama `GenerationSimulatorPage.tsx:91–151` & `EngineeringInsightsPage.tsx` |

---

### KATEGORI 45: Ekspansi Lokalisasi Audio & UI Tahap 4 — 36 Komponen `id`, Bahasa `fr` & `de`, Audio Glosarium & Kamus UI (`96 file`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **45A. 36 Indonesian Component Audio Briefs (`.mp3`)** | `W4-CMPI-001` – `W4-CMPI-036` | `apps/web/public/audio/components/id/audio-comp-reservoir.mp3` … `audio-comp-downstream-channel.mp3` (`36 file`, suara `Damayanti`, `-16 LUFS`) | `ComponentInspector.tsx:63–81` (tombol *"Dengarkan Ringkasan Komponen (ID)"*) |
| **45B. 9 French Stage Voiceovers + 9 WebVTT (`fr`)** | `W4-FR-001` – `W4-FR-018` | `apps/web/public/audio/voiceover/fr/vo-stage-01..09-*.mp3` (`9`) & `apps/web/public/audio/captions/fr/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (pemilih bahasa `FR` — bahasa resmi standar IEC!) |
| **45C. 9 German Stage Voiceovers + 9 WebVTT (`de`)** | `W4-DE-001` – `W4-DE-018` | `apps/web/public/audio/voiceover/de/vo-stage-01..09-*.mp3` (`9`) & `apps/web/public/audio/captions/de/stage-01..09-*.vtt` (`9`) | `EnergyJourneyPage.tsx` (pemilih bahasa `DE` — terminologi turbin Eropa) |
| **45D. 18 Bilingual Glossary Audio Clips (`en` + `id`)** | `W4-GLSV-001` – `W4-GLSV-018` | `apps/web/public/audio/glossary/en/glos-{termId}.mp3` (`9`) & `apps/web/public/audio/glossary/id/glos-{termId}.mp3` (`9`) untuk semua 9 entri `glossary-and-refs.json` | `TechnicalLibraryPage.tsx` (tombol speaker audio di setiap kartu glosarium!) |
| **45E. 6 Complete UI Localization Dictionaries (`.json`)** | `W4-UIL-001` – `W4-UIL-006` | `apps/web/public/i18n/ui-strings-{en,id,ja,es,fr,de}.json` (`6 file` mencakup seluruh label `AppShell`, `Overview`, `AnatomyToolbar`, `ComponentInspector`, `ControlDeck`, `WarningCode`, & `Library`) | `AppShell.tsx` & `uiStore.ts` (pemilih bahasa UI 6-bahasa siap pasang!) |

---

### KATEGORI 46: Material PBR Lingkungan Musiman, 6 HDRI/Skybox Waktu-Hari, 8 Baked Lightmaps & 6 Projection Cookies (`44 file`)

#### 46A. 6 Seasonal & Environmental Weathering PBR Sets (`18 file`: `albedo.png`, `normal.png`, `orm.png` `1024²` di `apps/web/public/textures/pbr-env/`)

| ID Aset | Direktori (`pbr-env/...`) | Deskripsi Permukaan Baru (0% Overlap Cat 3/14/29) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-PBE-001` | `mossy-wet-dam-wall/` | Beton hilir bendungan berlumut hijau gelap & jejak rembesan lembap musiman | `SubAReservoirDam.tsx` (mode cuaca hujan/musim basah) |
| `W4-PBE-002` | `dry-drawdown-silt-bed/` | Endapan lumpur dasar waduk retak-retak kering saat muka air surut 55 m | `SubAReservoirDam.tsx` (berpasangan dengan `state-reservoir-drawdown-55m.glb`) |
| `W4-PBE-003` | `alpine-snow-dusted-granite/` | Granit pegunungan berlapis salju tipis untuk preset musim dingin | `env-valley-gorge-terrain.glb` (mode musiman) |
| `W4-PBE-004` | `wet-rain-slicked-concrete/` | Beton basah reflektif (`roughness ~0.18`) untuk efek badai monsun | `Powerhouse.tsx` (atap & apron luar) & `SubFDischarge.tsx` |
| `W4-PBE-005` | `pine-forest-valley-slope/` | Tekstur vegetasi lereng pinus pegunungan untuk tebing latar belakang DAS | `env-valley-gorge-terrain.glb` |
| `W4-PBE-006` | `rusted-weathered-trash-rack/` | Baja kisi saringan berkarat & berkerak mineral untuk demo degradasi | `SubAReservoirDam.tsx` (`comp-trash-rack` mode failure) |

#### 46B. 6 Time-of-Day & Weather HDRIs + Matching Skyboxes (`12 file`: `6 .hdr` + `6 .webp` di `apps/web/public/env/time-of-day/`)

| Range ID Aset | Daftar 12 File (`apps/web/public/env/time-of-day/env-tod-*.{hdr,webp}`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-TOD-001` – `W4-TOD-012` | `env-tod-dawn-mist.{hdr,webp}`, `env-tod-noon-alpine.{hdr,webp}`, `env-tod-golden-sunset.{hdr,webp}`, `env-tod-night-floodlights.{hdr,webp}`, `env-tod-monsoon-storm.{hdr,webp}`, `env-tod-control-room-warm.{hdr,webp}` | `StudioLighting.tsx:1–26` (pemilih suasana pencahayaan Fajar / Siang / Senja / Malam / Badai) |

#### 46C. 8 Baked Lightmaps & Night-Mode Emission Maps (`apps/web/public/textures/lightmaps/`, `1024×1024` `.png`)

| Range ID Aset | Daftar 8 File (`apps/web/public/textures/lightmaps/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-LMP-001` – `W4-LMP-008` | `lm-powerhouse-hall.png`, `lm-turbine-pit-interior.png`, `lm-generator-stator-bore.png`, `lm-switchyard-night-flood.png`, `lm-dam-crest-lamps.png`, `lm-transformer-bay-night.png`, `lm-control-gallery-glow.png`, `lm-tailrace-water-bounce.png` | Channel `lightMap` / `emissiveMap` Three.js pada `Powerhouse.tsx`, `SubDGenerator.tsx`, `SubEElectrical.tsx` untuk visual realistis di GPU ringan |

#### 46D. 6 Light Projection Cookies / Gobo Maps (`apps/web/public/textures/cookies/`, `512×512` `.png`)

| Range ID Aset | Daftar 6 File (`apps/web/public/textures/cookies/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-CKY-001` – `W4-CKY-006` | `cookie-caustic-water-spot.png`, `cookie-highbay-led-cone.png`, `cookie-warning-beacon-sweep.png`, `cookie-cloud-valley-shadow.png`, `cookie-grating-floor-shadow.png`, `cookie-turbine-blade-gobo.png` | `SpotLight.map` di `StudioLighting.tsx` (proyeksi sorot lampu high-bay, bayangan awan lembah, & kisi lantai baja) |

---

### KATEGORI 47: 36 Diagram Konstruksi & Material Per Komponen + 12 Kartu Spesifikasi Metalurgi (`48 file` `.svg`)

> **Menutup celah tab `Construction` di `ComponentInspector.tsx:150–175`** yang saat ini baru berisi paragraf teks.

#### 47A. 36 Component Construction & Material Layer Diagrams (`apps/web/public/images/construction/`, `760×380` `.svg`)

| Range ID Aset | Pola Path (`apps/web/public/images/construction/const-<componentId>.svg`) | Konten Khusus | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-CNS-001` – `W4-CNS-036` | `const-comp-reservoir.svg` … `const-comp-downstream-channel.svg` (**36/36 komponen kanonik**) | Diagram potongan lapisan material, ketebalan struktural, standar ASTM/IEC/ISO, metode fabrikasi (beton massa/tempa/cor CA6NM/laminasi M19/VPI), dan atribut cutaway dari `components.json` | `ComponentInspector.tsx:150–175` (`activeTab === 'construction'`) |

#### 47B. 12 Engineering Material & Metallurgy Reference Swatch Cards (`apps/web/public/images/materials-spec/`, `420×220` `.svg`)

| Range ID Aset | Daftar 12 File (`apps/web/public/images/materials-spec/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-MAT-001` – `W4-MAT-006` | `mat-card-mass-concrete-c35.svg`, `mat-card-astm-a516-penstock-steel.svg`, `mat-card-ca6nm-martensitic-runner.svg`, `mat-card-forged-42crmo4-shaft.svg`, `mat-card-babbitt-astm-b23-bearing.svg`, `mat-card-m19-silicon-steel-core.svg` | Kartu tooltip/drawer saat mengklik nama material di tab `Construction` & `TechnicalLibraryPage.tsx` |
| `W4-MAT-007` – `W4-MAT-012` | `mat-card-etp-copper-roebel-bar.svg`, `mat-card-vpi-class-f-mica-epoxy.svg`, `mat-card-iec-60296-transformer-oil.svg`, `mat-card-sf6-arc-quenching-gas.svg`, `mat-card-wet-process-porcelain.svg`, `mat-card-acsr-overhead-conductor.svg` | Memuat kekuatan luluh (MPa), batas suhu (°C), kekuatan dielektrik (kV/mm), & ketahanan kavitasi |

---

### KATEGORI 48: 36 Diagram Mekanisme Operasi Per Komponen + 8 Diagram Alir SOP Ruang Kontrol (`44 file` `.svg`)

> **Menutup celah tab `Operation` di `ComponentInspector.tsx:177–192`** sekaligus menambah 8 prosedur SOP operasional operator PLTA nyata.

#### 48A. 36 Component Operating Mechanism & Control Cycle Diagrams (`apps/web/public/images/operation/`, `760×360` `.svg`)

| Range ID Aset | Pola Path (`apps/web/public/images/operation/oper-<componentId>.svg`) | Konten Khusus | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-OPR-001` – `W4-OPR-036` | `oper-comp-reservoir.svg` … `oper-comp-downstream-channel.svg` (**36/36 komponen kanonik**) | Alur visual *Input State → Active Physical Mechanism → Control/Feedback Loop → Output State* + batasan operasi disintesis dari `operatingMechanism` & `typicalOperatingConsiderations` | `ComponentInspector.tsx:177–192` (`activeTab === 'operation'`) |

#### 48B. 8 Control-Room Standard Operating Procedure (SOP) Flowcharts (`apps/web/public/images/sop/`, `920×480` `.svg`)

| ID Aset | Target File Path | Prosedur Operasional Standar | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W4-SOP-001` | `apps/web/public/images/sop/sop-01-cold-startup-to-sync.svg` | Prosedur *Cold Start-Up*: pompa oil-lift → pengisian volute → buka MIV → gate 15% → 250 rpm → AVR flash → tutup breaker sinkron | `GenerationSimulatorPage.tsx` (`Startup`) & `TechnicalLibraryPage.tsx` |
| `W4-SOP-002` | `apps/web/public/images/sop/sop-02-normal-load-dispatch-ramp.svg` | Prosedur kenaikan/penurunan beban terkendali menjaga zona bebas kavitasi & batas MVA | `GenerationSimulatorPage.tsx` (`Normal` / `High Load`) |
| `W4-SOP-003` | `apps/web/public/images/sop/sop-03-planned-normal-shutdown.svg` | Prosedur penghentian terencana: turunkan MW ke 0 → buka 52G → tutup wicket gate → tutup MIV → rem udara di `< 25%` rpm | `GenerationSimulatorPage.tsx` (`Shutdown`) |
| `W4-SOP-004` | `apps/web/public/images/sop/sop-04-emergency-esd-load-rejection.svg` | Prosedur *Emergency Shutdown (ESD)* saat trip jaringan: cegah runaway speed & serap water hammer via surge tank | `GenerationSimulatorPage.tsx` & `ComponentInspector` (`comp-surge-tank`) |
| `W4-SOP-005` | `apps/web/public/images/sop/sop-05-black-start-island-mode.svg` | Prosedur *Black Start* mandiri dari baterai DC stasiun saat jaringan nasional padam total | `TechnicalLibraryPage.tsx` |
| `W4-SOP-006` | `apps/web/public/images/sop/sop-06-draft-tube-dewatering-loto.svg` | Prosedur pengeringan sumur turbin & Lock-Out/Tag-Out (LOTO) pintu intake + stoplog hilir untuk inspeksi runner | `ComponentInspector` (`comp-intake-gate`, `comp-draft-tube-outlet`) |
| `W4-SOP-007` | `apps/web/public/images/sop/sop-07-flood-spillway-gate-routing.svg` | Prosedur pembukaan bertahap simetris 3 pintu radial spillway saat debit banjir melebihi kapasitas turbin | `ComponentInspector` (`comp-spillway`, `comp-reservoir`) |
| `W4-SOP-008` | `apps/web/public/images/sop/sop-08-transformer-buchholz-trip-response.svg` | Prosedur tanggap darurat relai gas Buchholz / diferensial 87T trafo GSU & isolasi switchyard 132 kV | `ComponentInspector` (`comp-step-up-transformer`, `comp-switchyard`) |

---

### KATEGORI 49: Paket Mikro-Animasi Web Ringan (`12 Lottie JSON` + `12 Live Animated CSS/SMIL SVGs` — `24 file`)

*Zero-WebGL (`< 15 KB` per file), mulus 60 FPS, dan secara native menghormati `@media (prefers-reduced-motion: reduce)` selaras `uiStore.ts`.*

#### 49A. 12 Lottie-Compatible Vector Micro-Animations (`apps/web/public/animations/lottie/`, `.json`)

| Range ID Aset | Daftar 12 File (`apps/web/public/animations/lottie/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-LOT-001` – `W4-LOT-006` | `lottie-francis-runner-loader.json`, `lottie-water-flow-pulse.json`, `lottie-ac-3phase-sine-wave.json`, `lottie-synchroscope-lock.json`, `lottie-magnetic-flux-orbit.json`, `lottie-wasm-engine-boot.json` | Indikator muat WASM (`simulationBridge.ts`), status live header `GenerationSimulatorPage`, & splash screen `OverviewPage` |
| `W4-LOT-007` – `W4-LOT-012` | `lottie-cavitation-bubble-alert.json`, `lottie-wicket-gate-aperture.json`, `lottie-energy-cascade-meter.json`, `lottie-grid-tower-spark.json`, `lottie-parity-verified-check.json`, `lottie-journey-complete-burst.json` | Badge peringatan `ControlDeck.tsx`, lencana paritas `EngineeringInsightsPage.tsx`, & selebrasi Stage 09 `EnergyJourneyPage.tsx` |

#### 49B. 12 Live Animated CSS/SMIL Engineering Diagrams (`apps/web/public/animations/svg-live/`, `.svg`)

| Range ID Aset | Daftar 12 File (`apps/web/public/animations/svg-live/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W4-LSV-001` – `W4-LSV-006` | `live-9stage-energy-flow-animated.svg`, `live-spiral-volute-swirl.svg`, `live-euler-velocity-triangle.svg`, `live-3phase-120deg-waveforms.svg`, `live-24pole-airgap-flux.svg`, `live-surge-tank-oscillation.svg` | Fallback edukatif interaktif di mode 2D (`PlantSchematic2DFallback.tsx`), `EnergyJourneyPage`, & `TechnicalLibraryPage` (berhenti otomatis saat `reducedMotion` aktif) |
| `W4-LSV-007` – `W4-LSV-012` | `live-spillway-hydraulic-jump.svg`, `live-governor-droop-shift.svg`, `live-hill-chart-bep-tracker.svg`, `live-mass-conservation-loop.svg`, `live-transformer-11-to-132kv-flux.svg`, `live-breaker-sync-closure.svg` | Visualisasi konsep fisika hidup tanpa perlu membebani GPU WebGL |

---

### KATEGORI 50: Dataset Transient & Hidrologi, 6 Jupyter Notebooks, 6 Paket LMS, 6 Konfigurasi PLTA & 6 Test Fixtures (`30 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **50A. 6 Transient & Hydrological CSV Datasets** | `W4-DS4-001` – `W4-DS4-006` | `docs/media/datasets-adv/`: `transient-startup-0-to-30s.csv`, `transient-load-rejection-surge.csv`, `transient-shutdown-coastdown-180s.csv`, `annual-8760h-hydrology-dispatch.csv`, `comparison-50hz-vs-60hz-matrix.csv`, `generator-loss-breakdown-0-to-55mw.csv` | Praktikum komputasi dinamis, ekonomi energi tahunan (~245 GWh), & pemodelan Excel/Python/MATLAB |
| **50B. 6 Ready-to-Run Educational Jupyter Notebooks (`.ipynb`)** | `W4-JNB-001` – `W4-JNB-006` | `docs/media/notebooks/`: `nb-01-verify-denryu-physics-parity.ipynb`, `nb-02-plot-francis-hill-chart-3d.ipynb`, `nb-03-sensitivity-derivatives-analysis.ipynb`, `nb-04-cavitation-thoma-sigma-lab.ipynb`, `nb-05-annual-energy-fdc-economics.ipynb`, `nb-06-water-hammer-surge-simulation.ipynb` | Modul praktikum pemrograman Python/NumPy/Matplotlib kampus langsung membaca CSV `docs/media/datasets*` |
| **50C. 6 LMS Assessment & Quiz Bank Exports** | `W4-LMS-001` – `W4-LMS-006` | `docs/media/lms/`: `denryu-quiz-bank-50-questions-en.xml` (Moodle XML), `denryu-quiz-bank-50-questions-id.xml` (Moodle XML ID), `denryu-quiz-bank-qti-v21.json` (Canvas/Blackboard), `denryu-quiz-bank-moodle.gift`, `denryu-rubric-assessment-matrix.csv`, `denryu-learning-outcomes-abet-mapping.json` | Impor langsung 50 soal terverifikasi & rubrik ke Moodle, Canvas, Blackboard, atau Google Classroom |
| **50D. 6 Multi-Archetype Plant Reference Config JSONs** | `W4-PLT-001` – `W4-PLT-006` | `apps/web/public/data-packs/plants/`: `plant-ref-kaplan-lowhead-25mw.json`, `plant-ref-pelton-highhead-120mw.json`, `plant-ref-pumped-storage-300mw.json`, `plant-ref-micro-hydro-500kw.json`, `plant-ref-denryu-60hz-variant.json`, `plant-ref-denryu-twin-unit-100mw.json` | Template konfigurasi pembanding untuk ekstensi masa depan `PlantConfig` tanpa menyentuh `data/plant-config/denryu-unit-01.json` |
| **50E. 6 Automated Physics & UI Regression Test Fixtures (`.json`)** | `W4-FIX-001` – `W4-FIX-006` | `docs/media/test-fixtures/`: `fixture-golden-scenarios-a-to-f.json`, `fixture-edge-cases-zero-negative-clamped.json`, `fixture-all-8-warning-triggers.json`, `fixture-parity-tolerance-1e-12.json`, `fixture-insights-engine-all-rules.json`, `fixture-camera-presets-bounds.json` | Data uji deterministik lintas Rust (`cargo test`), Vitest (`simulator.test.tsx`), & pytest (`apps/api`) |

---

### KATEGORI 51: Paket Audio Spasial 3D (`PositionalAudio`), Ambience Cuaca & Alarm ISA-18.2 (`24 file` `.ogg` Opus 48 kHz)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **51A. 10 Spatial 3D Point-Source Loops (`THREE.PositionalAudio`)** | `W4-SPA-001` – `W4-SPA-010` | `apps/web/public/audio/spatial-3d/`: `pos-spillway-crest-splash.ogg`, `pos-intake-submerged-suction.ogg`, `pos-penstock-steel-vibration.ogg`, `pos-spiral-casing-hum.ogg`, `pos-bearing-oil-film-swish.ogg`, `pos-slip-ring-brush-whine.ogg`, `pos-gsu-100hz-magnetostriction.ogg`, `pos-switchyard-132kv-corona.ogg`, `pos-radiator-cooling-airflow.ogg`, `pos-tailrace-river-exit.ogg` | Dipasang di titik koordinat 3D `SubA`–`SubF` dalam `PlantScene.tsx` sehingga suara berubah realistis saat user meng-orbit kamera! |
| **51B. 6 Environmental Weather & Valley Ambience Beds** | `W4-WXA-001` – `W4-WXA-006` | `apps/web/public/audio/weather/`: `wx-alpine-wind-calm.ogg`, `wx-monsoon-heavy-rain.ogg`, `wx-distant-thunder-dam.ogg`, `wx-valley-river-birds.ogg`, `wx-night-crickets-switchyard.ogg`, `wx-powerhouse-room-tone.ogg` | Berpasangan otomatis dengan 6 preset waktu-hari & cuaca di Kategori 46B (`StudioLighting.tsx`) |
| **51C. 8 ISA-18.2 Graded Control-Room Alarms & Interlocks** | `W4-ALM-001` – `W4-ALM-008` | `apps/web/public/audio/alarms/`: `alm-priority-low-advisory.ogg`, `alm-priority-med-warning.ogg`, `alm-priority-high-critical.ogg`, `alm-priority-esd-trip-klaxon.ogg`, `alm-acknowledge-beep.ogg`, `alm-sync-breaker-slam-heavy.ogg`, `alm-co2-fire-pre-discharge.ogg`, `alm-turbine-overspeed-chirp.ogg` | Audio peringatan berjenjang untuk `GenerationSimulatorPage.tsx` & `annunciators/` (Kat 44B) |

---

### KATEGORI 52: Paket Fisik Kelas — Buku Saku, Kartu Kuartet, Boardgame, Blok Cetak 3D Modular & Pola Laser-Cut (`24 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **52A. 8 Printable Classroom Handbooks, Games & Exam Packs (`.pdf`)** | `W4-KIT-001` – `W4-KIT-008` | `docs/media/curriculum/kits/`: `denryu-pocket-field-handbook-en.pdf`, `denryu-buku-saku-lapangan-id.pdf`, `denryu-36-component-trump-cards-print-sheet.pdf`, `denryu-hydropower-boardgame-energy-path-a2.pdf`, `denryu-color-and-label-anatomy-workbook.pdf`, `denryu-operator-exam-pack-with-solutions.pdf`, `denryu-commissioning-checklist-sheet.pdf`, `denryu-museum-visitor-brochure-trifold.pdf` | Cetak kelas/lab Teknik Mesin, Elektro, SMK Energi Terbarukan, & pameran museum |
| **52B. 8 Modular Snap-Fit 3D-Printable Plant Blocks (`1:250` `.stl`)** | `W4-MOD-001` – `W4-MOD-008` | `docs/media/3d-print/modular-plant/`: `block-01-gravity-dam.stl`, `block-02-spillway-chute.stl`, `block-03-surge-tank-penstock.stl`, `block-04-powerhouse-cutaway-shell.stl`, `block-05-spiral-case-base.stl`, `block-06-generator-stator-rotor.stl`, `block-07-gsu-transformer-bay.stl`, `block-08-transmission-pylon-tailrace.stl` | Kit bongkar-pasang miniatur PLTA DENRYU 8-blok cetak FDM/SLA untuk meja praktikum! |
| **52C. 8 Laser-Cut / CNC Acrylic 2D Engraving Patterns (`.svg`)** | `W4-LSR-001` – `W4-LSR-008` | `docs/media/laser-cut/`: `laser-shadowbox-layer1-dam-water.svg`, `laser-shadowbox-layer2-penstock-volute.svg`, `laser-shadowbox-layer3-runner-generator.svg`, `laser-shadowbox-layer4-frame-labels.svg`, `laser-2d-working-wicket-gate-demo.svg`, `laser-synchroscope-teaching-dial.svg`, `laser-denryu-unit01-nameplate-plaque.svg`, `laser-denryu-emblem-coaster-set.svg` | Pemotongan laser akrilik/plywood 3 mm (warna merah = cut, biru = engrave) untuk FabLab/makerspace kampus |

---

### KATEGORI 53: Paket Video Presentasi Lanjutan — Vertikal `9:16` Shorts, Split-Screen Comparisons & Feature Demos (`32 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **53A. 6 Vertical `9:16` Educational Science Shorts (`12 file`: `.webm` + `.png` cover `1080×1920`)** | `W4-SHR-001` – `W4-SHR-012` | `docs/media/shorts/`: `short-01-how-50mw-dam-works.{webm,png}`, `short-02-inside-15blade-francis.{webm,png}`, `short-03-why-250rpm-never-changes.{webm,png}`, `short-04-what-causes-cavitation.{webm,png}`, `short-05-11kv-to-132kv-explained.{webm,png}`, `short-06-zero-water-consumed.{webm,png}` | Edukasi sains vertikal YouTube Shorts / Reels / TikTok / layar totem portrait pameran |
| **53B. 6 Animated Split-Screen Comparisons (`12 file`: `.webm` + `.gif`)** | `W4-CMP-001` – `W4-CMP-012` | `docs/media/comparisons/`: `cmp-01-normal-vs-exploded-36parts.{webm,gif}`, `cmp-02-3d-webgl-vs-2d-svg-fallback.{webm,gif}`, `cmp-03-scenario-a-85m-vs-c-55m.{webm,gif}`, `cmp-04-scenario-a-nominal-vs-d-degraded.{webm,gif}`, `cmp-05-pelton-vs-francis-vs-kaplan.{webm,gif}`, `cmp-06-dark-lab-vs-classroom-projector.{webm,gif}` | Dokumentasi web, slide perbandingan dosen, dan README showcase |
| **53C. 4 UI Feature Walkthrough Micro-Demos (`8 file`: `.webm` + `.gif`)** | `W4-FDM-001` – `W4-FDM-008` | `docs/media/feature-demos/`: `feat-01-hierarchy-search-section-cut.{webm,gif}`, `feat-02-francis-5mode-inspection.{webm,gif}`, `feat-03-simulator-live-sweep-warnings.{webm,gif}`, `feat-04-library-glossary-katex-search.{webm,gif}` | Tutorial onboarding cepat (`Help` modal) & dokumentasi fitur |

---

### KATEGORI 54: Paket Ekosistem Developer, PWA Store Mockups, Peta Arsitektur Codebase & Design System Tokens (`26 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **54A. 6 Framed App-Store & PWA Install Screenshots (`.png`)** | `W4-STR-001` – `W4-STR-006` | `docs/media/store-assets/`: `store-desktop-01-overview-1280x800.png`, `store-desktop-02-anatomy-1280x800.png`, `store-desktop-03-simulator-1280x800.png`, `store-desktop-04-insights-1280x800.png`, `store-mobile-01-journey-750x1334.png`, `store-mobile-02-simulator-750x1334.png` | `site.webmanifest` (`screenshots[]` rich PWA install prompt), Product Hunt, & landing page dokumentasi |
| **54B. 6 Codebase Engineering Architecture Diagrams (`.svg`)** | `W4-ARC-001` – `W4-ARC-006` | `docs/media/dev-arch/`: `arch-01-zustand-4stores-dataflow.svg`, `arch-02-rust-crate-module-graph.svg`, `arch-03-webworker-wasm-lifecycle.svg`, `arch-04-r3f-scene-graph-hierarchy.svg`, `arch-05-ssot-json-validation-pipeline.svg`, `arch-06-ci-cd-github-pages-deploy.svg` | `ARCHITECTURE.md`, `CONTRIBUTING.md`, & onboarding developer baru |
| **54C. 8 W3C Design System Tokens & Figma Spec Sheets** | `W4-DST-001` – `W4-DST-008` | `docs/media/design-system/`: `denryu-design-tokens.w3c.json`, `denryu-tailwind-theme-extension.json`, `denryu-color-palette-spec-sheet.svg`, `denryu-typography-scale-sheet.svg`, `denryu-spacing-elevation-grid.svg`, `denryu-component-states-matrix.svg`, `denryu-motion-easing-curves.svg`, `denryu-iconography-grid-spec.svg` | Sinkronisasi desain Figma / Style Dictionary / dokumentasi `DESIGN.md` |
| **54D. 6 Open-Source Community & Conference Assets** | `W4-COM-001` – `W4-COM-006` | `docs/media/community/`: `slide-deck-template-16x9-dark.svg`, `slide-deck-template-16x9-light.svg`, `conference-poster-a0-academic.pdf`, `github-sponsors-banner.png`, `contributor-workflow-visual.svg`, `release-notes-v4-card.png` | Presentasi konferensi akademis (poster A0), template slide, & rilis GitHub |

---

## 4. Matriks Pemasangan Cepat Berdasarkan Modul Codebase

| Modul Codebase DENRYU | Aset Gelombang 4 yang Dipasang di Sana |
| --- | --- |
| `apps/web/src/features/plant-anatomy/ComponentInspector.tsx` | **Tab `Construction` (`L150–175`):** 36 `const-*.svg` + 12 `mat-card-*.svg` (`Kat. 47`). **Tab `Operation` (`L177–192`):** 36 `oper-*.svg` (`Kat. 48A`). **Tab `Relations` (`L194–265`):** 36 `rel-map-*.svg` (`Kat. 43A`). **Header Audio:** 36 audio komponen `id` (`Kat. 45A`) |
| `apps/web/src/features/plant-anatomy/AnatomyToolbar.tsx` & `presets.ts` | 12 thumbnail kamera aktual `cam-preview-*.webp` (`Kat. 43B`), demo walkthrough UI (`Kat. 53C`) |
| `apps/web/src/components-3d/PlantScene.tsx`, `StudioLighting.tsx` & `plantModelLoader.ts` | 36 `LOD2` ultra-lite GLB (`Kat. 41A`), 10 tooling overhaul (`Kat. 41B`), 8 konteks DAS (`Kat. 41C`), 6 PBR musiman + 6 HDRI/skybox waktu-hari + 8 baked lightmap + 6 cookies (`Kat. 46`), 10 `PositionalAudio` + 6 weather ambience (`Kat. 51A–B`) |
| `apps/web/src/features/simulator/GenerationSimulatorPage.tsx`, `ControlDeck.tsx` & `SimulationCharts.tsx` | 6 layar SCADA ISA-101 (`Kat. 44A`), 16 annunciator tiles (`Kat. 44B`), 12 panduan baca grafik/KPI (`Kat. 44C`), 8 SOP operator (`Kat. 48B`), 8 alarm ISA-18.2 (`Kat. 51C`), Lottie micro-animations (`Kat. 49A`) |
| `apps/web/src/features/energy-journey/EnergyJourneyPage.tsx` | 18 audio+VTT Prancis `fr` & 18 Jerman `de` (`Kat. 45B–C`), live animated SVGs (`Kat. 49B`) |
| `apps/web/src/features/library/TechnicalLibraryPage.tsx` & `OverviewPage.tsx` | 6 AR tabletop diorama + 6 AR markers + 6 manifest (`Kat. 42`), 18 audio glosarium EN/ID (`Kat. 45D`), 6 plant reference config JSONs (`Kat. 50D`), 12 kartu metalurgi (`Kat. 47B`) |
| `apps/web/src/app/AppShell.tsx`, `uiStore.ts` & `site.webmanifest` | 6 kamus terjemahan UI JSON (`en/id/ja/es/fr/de`, `Kat. 45E`), 6 framed PWA Store screenshots (`Kat. 54A`), 12 Lottie loaders (`Kat. 49A`) |
| `docs/media/` (Kampus, LMS, FabLab, Media & Developer) | 30 dataset transient/Jupyter/LMS/fixtures (`Kat. 50`), 24 buku saku/boardgame/8 blok STL modular/8 laser-cut (`Kat. 52`), 32 video shorts/split-screen/demos (`Kat. 53`), 26 store/architecture/design-tokens/conference (`Kat. 54`) |

---

## 5. Urutan Prioritas Produksi Gelombang 4 (`W4-P0` → `W4-P3`)

1. **`W4-P0` (Menutup 3 Tab Kosong Inspector, Camera Picker, SCADA & `LOD2` Mobile — `210 file`):**
   - `Kat. 41A` (`36`): 36 `LOD2` Ultra-Lite Mobile/WebXR GLBs.
   - `Kat. 43A, 43B` (`48`): 36 Component Relationship Ego-Maps + 12 Camera Preset 3D Previews.
   - `Kat. 44A, 44C` (`18`): 6 SCADA ISA-101 HMI Mimics + 12 Chart/KPI Guides.
   - `Kat. 47A, 47B` (`48`): 36 Construction Layer SVGs + 12 Material Metallurgy Cards.
   - `Kat. 48A, 48B` (`44`): 36 Operation Cycle SVGs + 8 Control-Room SOP Flowcharts.
   - `Kat. 44B` (`16`): 16 IEC Alarm Annunciator Tiles.
2. **`W4-P1` (AR/WebXR Tabletop, Pencahayaan Waktu-Hari, Tooling/Konteks 3D & Mikro-Animasi — `104 file`):**
   - `Kat. 41B, 41C` (`18`): 10 Maintenance Tooling GLBs + 8 Watershed Site Context GLBs.
   - `Kat. 42` (`18`): 6 AR Tabletop GLBs + 6 AR Fiducial Markers + 6 WebXR Manifests.
   - `Kat. 46` (`44`): 6 Seasonal PBR Sets (`18`) + 6 Time-of-Day HDRIs/Skyboxes (`12`) + 8 Lightmaps + 6 Cookies.
   - `Kat. 49` (`24`): 12 Lottie JSONs + 12 Live Animated CSS/SMIL SVGs.
3. **`W4-P2` (Ekspansi Audio 6 Bahasa, Spatial 3D Audio, LMS, Jupyter & Transient Data — `150 file`):**
   - `Kat. 45` (`96`): 36 ID Component Audio + 18 FR + 18 DE + 18 Glossary Audio + 6 UI i18n JSONs.
   - `Kat. 50` (`30`): 6 Transient CSVs + 6 Jupyter `.ipynb` + 6 LMS Exports + 6 Multi-Plant JSONs + 6 Test Fixtures.
   - `Kat. 51` (`24`): 10 Spatial 3D Point-Sources + 6 Weather Beds + 8 ISA-18.2 Alarms (`.ogg` Opus).
4. **`W4-P3` (Kit Cetak/Laser/Modular 3D-Print, Video Shorts/Comparisons & Paket Developer/Conference — `82 file`):**
   - `Kat. 52` (`24`): 8 Print Kits/Games/Exams PDF + 8 Modular Plant STLs + 8 Laser-Cut SVGs.
   - `Kat. 53` (`32`): 12 Vertical Shorts (`.webm`+`.png`) + 12 Split-Screen Clips + 8 UI Feature Demos.
   - `Kat. 54` (`26`): 6 Store Mockups + 6 Dev Architecture SVGs + 8 W3C Design System Specs + 6 Community/Conference Assets.

---

## 6. Checklist Validasi Kualitas Sebelum Pemasangan

- [ ] **Zero-Overlap Audit:** Seluruh 546 path file Gelombang 4 diverifikasi 0% tabrakan terhadap 1.417 file Gelombang 1+2+3 (total gabungan tepat `1.963` file).
- [ ] **3D `LOD2` & AR Compliance:** Seluruh 36 `comp-*-lod2.glb` `< 200 tris` & `< 6 KB`, dan 6 `ar-tabletop-*.glb` ber-origin di alas `Y = 0` dalam skala meter meja kerja.
- [ ] **3-Tab Inspector Completeness:** Seluruh 36 komponen memiliki pasangan lengkap `const-*.svg`, `oper-*.svg`, dan `rel-map-*.svg` valid XML yang cocok 1-ke-1 dengan `components.json` & `relationships.json`.
- [ ] **Notebook, LMS & Fixture Validity:** Seluruh `.ipynb`, `.xml` (Moodle), `.gift`, `.json`, dan `.csv` lolos validasi parser sintaks & konsisten terhadap persamaan `denryu-engine`.
- [ ] **Audio & Reduced-Motion Compliance:** Seluruh `.mp3` (`-16 LUFS`) & `.ogg` (Opus 48 kHz) bebas clipping, WebVTT valid W3C, dan seluruh `live-*.svg` memuat `@media (prefers-reduced-motion: reduce)`.
- [ ] **License & Source Code Boundary:** Seluruh aset baru dicatat di `assets/ASSET_LICENSE_LOG.md` saat diproduksi, dan kode sumber aplikasi tetap 100% tidak tersentuh.
