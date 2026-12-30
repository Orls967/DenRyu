# DENRYU — Katalog Ekspansi Aset Gelombang 2 & Petunjuk Pemasangan Lengkap

> **Dokumen ini adalah panduan ekspansi Gelombang 2 (Wave 2)** untuk seluruh aset tambahan yang dapat dibuat bagi proyek **DENRYU — Power Plant Anatomy & Energy Systems Explorer** (`denryu-hydro-unit-01`, PLTA konvensional Francis 50 MW / 24-kutub / 50 Hz) **tanpa tumpang tindih sedikit pun (0% duplikasi)** terhadap **467 file aset Gelombang 1** yang sudah diproduksi dan didokumentasikan di [`assets/ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`](./ASSET_CATALOG_AND_PLACEMENT_GUIDE.md).
>
> **Status & Batasan Dokumen:** Hanya katalog spesifikasi aset dan peta lokasi pemasangan di codebase. Tidak ada kode aplikasi (`apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, `data/`) yang diubah saat penyusunan katalog ini.

---

## 1. Ringkasan Eksekutif & Audit Zero-Overlap

| Gelombang | Cakupan Kategori | Jumlah File Aset | Status |
| --- | --- | ---: | --- |
| **Gelombang 1 (Baseline)** | Kategori 1 – Kategori 12 (`ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`) | **467 file** | Selesai dibuat & tervalidasi (`78.70 MB`) |
| **Gelombang 2 (Ekspansi Ini)** | **Kategori 13 – Kategori 26** (dokumen ini) | **484 file** | Terpetakan lengkap — siap diproduksi |
| **Total Gabungan DENRYU** | **26 Kategori Aset Menyeluruh** | **951 file** | Lengkap dari 3D, shader, audio, lokal ID, hingga museum & QA |

### Tabel Ringkasan 14 Kategori Baru (Gelombang 2)

| No | Kategori Ekspansi (Gelombang 2) | Direktori Target Utama | Jumlah File | Prioritas |
| :---: | --- | --- | ---: | :---: |
| **13** | Ekspansi Model 3D (30 LOD1 Mobile, 8 Half-Cutaway Shells, 4 Comparative Turbines, 10 Aux Assemblies, 4 3D-Print `.stl`) | `apps/web/public/models/{components,cutaways,comparative,aux-systems}/`, `docs/media/3d-print/` | **56** | W2-P0 / W2-P1 |
| **14** | Ekspansi Material PBR (12 Set Material Khusus), 7 Diagnostic Overlays & 10 Decal Industri Baru | `apps/web/public/textures/{pbr-ext,overlays,decals}/` | **54** | W2-P1 |
| **15** | MatCap Inspection Spheres, Color-Grading & Colorblind LUTs, Classroom/Valley HDRI & Skyboxes | `apps/web/public/textures/{matcaps,luts}/`, `apps/web/public/env/` | **18** | W2-P1 |
| **16** | Aset 3D Viewport Helpers (ViewCube, Spatial HUD Markers) & 6 Custom GLSL Shaders Lanjutan | `apps/web/public/textures/{gizmo,hud-3d}/`, `apps/web/public/shaders/` | **22** | W2-P1 |
| **17** | Visualisasi 2D Lanjutan (6 Subsystem Cutaways, 36-Edge Relationship Graph, Light/HC Schematics, 7 Chain Cards, 5 Engineering Diagrams, 36 Plant Context Locators) | `apps/web/public/images/{schematics,overview,diagrams,locators}/` | **57** | W2-P0 / W2-P1 |
| **18** | Diagram Engineering Insights (`insightsEngine`), FastAPI Sweep/Parity, Kurva Analitik, Asumsi Model & 7 Kartu Referensi Standar | `apps/web/public/images/{insights,charts,library}/` | **29** | W2-P1 |
| **19** | Instrumen Ruang Kontrol (8 Live-Drivable Vector Gauges) & 7 Custom Engineering Cursors | `apps/web/public/images/gauges/`, `apps/web/public/icons/cursors/` | **15** | W2-P1 |
| **20** | Offline Math Typography (`20` Self-Hosted KaTeX `.woff2`), 2 Dark/Print CSS & 6 Resilient Error / Onboarding States | `apps/web/public/fonts/katex/`, `apps/web/public/styles/`, `apps/web/public/images/ui/` | **28** | W2-P0 |
| **21** | Ekspansi Ikon UI Mikro & Navigasi (Nav, Inspector Tabs, Toolbar, Simulator, Analytics, Utility) | `apps/web/public/icons/{nav,tabs,toolbar,simulator,analytics,ui}/` | **48** | W2-P1 |
| **22** | Lokalisasi Bahasa Indonesia & Paket Aksesibilitas WCAG 2.1 AA (9 ID Voiceovers, 18 EN/ID WebVTT, 12 Bilingual Subsystem Audio Intros, 6 Localized Print/Brand, 3 A11y Sheets) | `apps/web/public/audio/{voiceover,captions}/`, `docs/media/id/`, `apps/web/public/images/{brand,accessibility}/` | **48** | W2-P0 / W2-P2 |
| **23** | Ekspansi Audio Fisika 60 Hz, Spatial Beds & 12 Mechanical/Hydraulic/UI Transition SFX | `apps/web/public/audio/{ambient,sfx}/` | **16** | W2-P2 |
| **24** | Paket Kurikulum Edukasi (12 Lecture Slides + PDF Deck, 36 Printable Component Flashcards + A4 PDF, 10 Diagnostic Quiz Cards) | `docs/media/curriculum/{slides,flashcards,quiz}/` | **60** | W2-P2 / W2-P3 |
| **25** | Hero 360° Turntable Showcase Loops, Mobile Responsive Demo & Museum Kiosk Displays | `docs/media/{turntables,kiosk}/`, `docs/media/` | **18** | W2-P2 / W2-P3 |
| **26** | Developer Docs, FastAPI/OpenAPI Branding, Report Export Templates & Visual QA Calibration Targets | `docs/media/{api,dev,qa}/`, `apps/web/public/images/export/` | **15** | W2-P3 |
| | **TOTAL ASET EKSPANSI GELOMBANG 2** | | **484 file** | |

---

## 2. Konvensi Teknis, Lisensi & Kepatuhan Desain

Seluruh aset Gelombang 2 wajib mematuhi standar inti proyek DENRYU:
1. **Sistem Koordinat 3D (`ASSET_GUIDELINES.md` §1):** Right-handed `+Y Up`, `+X Downstream` (aliran air dari Waduk `-X` menuju Tailrace `+X`), skala `1 unit = 1 meter`, pusat poros turbin-generator pada `(0, 0, 0)`.
2. **Estetika & Palet Warna (`DESIGN.md`):** Nuansa **Dark Science Museum / Engineering Lab** — latar `#0B1016`, panel `#151E27`, garis `#2B3B4A`, aksen air `#2589D8`, aksen teknis cyan `#36C5D9`, aksen daya listrik `#F5B942`, status hijau `#32C786`, peringatan `#F59E0B`, error `#EF4444`. **Dilarang** memakai efek neon cyberpunk atau glow berlebihan.
3. **Konsistensi Fisika (`SIMULATION_SPEC.md`):** Parameter baseline wajib merujuk `denryu-hydro-unit-01` ($H_\text{rated} = 85.0\text{ m}$, $Q_\text{nom} = 60.0\text{ m}^3/\text{s}$, $Q_\text{BEP} = 58.0\text{ m}^3/\text{s}$, $n_s = 250\text{ rpm}$, $f = 50\text{ Hz}$ atau opsi $60\text{ Hz}$, $N_p = 24\text{ poles}$, $P_h = 50.01\text{ MW}$, $P_m = 45.93\text{ MW}$, $P_e = 44.55\text{ MW}$, ceiling mekanik $58\text{ MW}$, ceiling listrik $55\text{ MW}$).
4. **Kepatuhan Lisensi (`ASSET_GUIDELINES.md` §6):** 100% aset orisinal/prosedural (`MIT / Project License`), `CC0 1.0`, `CC-BY 4.0`, atau `SIL OFL 1.1` (khusus font `KaTeX` berlisensi `SIL OFL 1.1` / `MIT` dari paket `katex@0.16.11` yang sudah terinstal). Setiap aset yang nantinya diproduksi wajib dicatat ke `assets/ASSET_LICENSE_LOG.md`.
5. **Zero-Overlap Verification:** Seluruh 484 path file di bawah telah diaudit terhadap 467 file Gelombang 1 yang ada di `apps/web/public/` dan `docs/media/` sehingga tidak ada satu pun file yang menimpa atau menduplikasi aset Gelombang 1.

---

## 3. Daftar Lengkap 484 Aset Gelombang 2 & Petunjuk Pemasangan

---

### KATEGORI 13: Ekspansi Model 3D — 30 Individual LOD1 Mobile, 8 Half-Cutaway Shells, 4 Comparative Turbines, 10 Aux Assemblies & 4 3D-Printable `.stl` (`56 file`)

> **Celah yang Ditutup:** Gelombang 1 hanya menyediakan `-lod1.glb` individual untuk 6 hero components (`comp-spiral-casing`, `comp-runner`, `comp-runner-blades`, `comp-rotor`, `comp-stator-winding`, `comp-step-up-transformer`). Gelombang 2 melengkapi **30 komponen LOD1 tersisa** (mencapai 36/36 komponen siap mobile), menambahkan **8 cangkang pre-sliced cutaway** (penampang padat bertepi rapi jauh lebih bersih dari WebGL clipping plane mentah), **4 model turbin pembanding edukatif**, **10 perakitan mekanis/hidrolis pendukung**, dan **4 file `.stl` cetak 3D**.

#### 13A. 30 Individual Non-Hero Component LOD1 Mobile Models (`.glb`)
*Format: glTF 2.0 binary (`.glb`), target `40–55%` poligon dari versi normal Gelombang 1, `meshId` / `name` identik dengan `ComponentId` kanonik.*

| ID Aset | Target File Path | Spesifikasi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-3D-001` | `apps/web/public/models/components/comp-reservoir-lod1.glb` | `.glb`, `< 1.5k tris` | `apps/web/src/components-3d/loaders/plantModelLoader.ts` (LOD1 mobile profile untuk `SubAReservoirDam.tsx`) |
| `W2-3D-002` | `apps/web/public/models/components/comp-dam-lod1.glb` | `.glb`, `< 2.5k tris` | `plantModelLoader.ts` + `SubAReservoirDam.tsx` (isolasi komponen mobile) |
| `W2-3D-003` | `apps/web/public/models/components/comp-spillway-lod1.glb` | `.glb`, `< 2.0k tris` | `plantModelLoader.ts` + `SubAReservoirDam.tsx` |
| `W2-3D-004` | `apps/web/public/models/components/comp-trash-rack-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubAReservoirDam.tsx` |
| `W2-3D-005` | `apps/web/public/models/components/comp-water-intake-lod1.glb` | `.glb`, `< 1.5k tris` | `plantModelLoader.ts` + `SubAReservoirDam.tsx` |
| `W2-3D-006` | `apps/web/public/models/components/comp-intake-gate-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubAReservoirDam.tsx` |
| `W2-3D-007` | `apps/web/public/models/components/comp-headrace-lod1.glb` | `.glb`, `< 1.0k tris` | `plantModelLoader.ts` + `SubBConveyance.tsx` |
| `W2-3D-008` | `apps/web/public/models/components/comp-pressure-tunnel-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubBConveyance.tsx` |
| `W2-3D-009` | `apps/web/public/models/components/comp-surge-tank-lod1.glb` | `.glb`, `< 1.8k tris` | `plantModelLoader.ts` + `SubBConveyance.tsx` |
| `W2-3D-010` | `apps/web/public/models/components/comp-penstock-lod1.glb` | `.glb`, `< 2.5k tris` | `plantModelLoader.ts` + `SubBConveyance.tsx` |
| `W2-3D-011` | `apps/web/public/models/components/comp-main-inlet-valve-lod1.glb` | `.glb`, `< 2.0k tris` | `plantModelLoader.ts` + `SubCTurbine.tsx` |
| `W2-3D-012` | `apps/web/public/models/components/comp-stay-vanes-lod1.glb` | `.glb`, `< 1.8k tris` | `plantModelLoader.ts` + `SubCTurbine.tsx` |
| `W2-3D-013` | `apps/web/public/models/components/comp-guide-vanes-lod1.glb` | `.glb`, `< 2.5k tris` | `plantModelLoader.ts` + `SubCTurbine.tsx` (tetap pertahankan 20 pivot node!) |
| `W2-3D-014` | `apps/web/public/models/components/comp-draft-tube-lod1.glb` | `.glb`, `< 2.2k tris` | `plantModelLoader.ts` + `SubCTurbine.tsx` |
| `W2-3D-015` | `apps/web/public/models/components/comp-main-shaft-lod1.glb` | `.glb`, `< 1.0k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-016` | `apps/web/public/models/components/comp-bearings-lod1.glb` | `.glb`, `< 1.8k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-017` | `apps/web/public/models/components/comp-stator-lod1.glb` | `.glb`, `< 2.4k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-018` | `apps/web/public/models/components/comp-field-winding-lod1.glb` | `.glb`, `< 2.2k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-019` | `apps/web/public/models/components/comp-generator-housing-lod1.glb` | `.glb`, `< 1.6k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-020` | `apps/web/public/models/components/comp-excitation-system-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-021` | `apps/web/public/models/components/comp-cooling-system-lod1.glb` | `.glb`, `< 1.8k tris` | `plantModelLoader.ts` + `SubDGenerator.tsx` |
| `W2-3D-022` | `apps/web/public/models/components/comp-generator-terminal-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-023` | `apps/web/public/models/components/comp-busbar-lod1.glb` | `.glb`, `< 1.4k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-024` | `apps/web/public/models/components/comp-circuit-breaker-lod1.glb` | `.glb`, `< 1.8k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-025` | `apps/web/public/models/components/comp-switchyard-lod1.glb` | `.glb`, `< 3.0k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-026` | `apps/web/public/models/components/comp-transmission-line-lod1.glb` | `.glb`, `< 2.8k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-027` | `apps/web/public/models/components/comp-electrical-grid-lod1.glb` | `.glb`, `< 2.0k tris` | `plantModelLoader.ts` + `SubEElectrical.tsx` |
| `W2-3D-028` | `apps/web/public/models/components/comp-draft-tube-outlet-lod1.glb` | `.glb`, `< 1.2k tris` | `plantModelLoader.ts` + `SubFDischarge.tsx` |
| `W2-3D-029` | `apps/web/public/models/components/comp-tailrace-lod1.glb` | `.glb`, `< 1.0k tris` | `plantModelLoader.ts` + `SubFDischarge.tsx` |
| `W2-3D-030` | `apps/web/public/models/components/comp-downstream-channel-lod1.glb` | `.glb`, `< 1.0k tris` | `plantModelLoader.ts` + `SubFDischarge.tsx` |

#### 13B. 8 Pre-Sliced 180° / Longitudinal Cutaway Hero Shells (`.glb`)
*Format: glTF 2.0 binary (`.glb`) dengan solid capped cross-section faces sehingga ketebalan dinding, galeri inspeksi, koil internal, dan alur aliran air tampil bersih saat mode `Cross-Section` atau `Section Cut`.*

| ID Aset | Target File Path | Deskripsi Geometri | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-3D-031` | `apps/web/public/models/cutaways/cutaway-dam-internal-gallery.glb` | Irisan vertikal bendungan gravitasi menampilkan galeri drainase inspeksi, tirai grouting pondasi, & belmouth intake tertanam | `SubAReservoirDam.tsx` (saat `sectionCut.enabled` atau Stage 01/02) |
| `W2-3D-032` | `apps/web/public/models/cutaways/cutaway-penstock-wall-section.glb` | Belahan longitudinal pipa pesat baja 180° menampilkan ketebalan plat baja, cincin pengaku eksternal, & jalur aliran | `SubBConveyance.tsx` (saat Stage 03 `Water Conveyance` atau `Section Cut`) |
| `W2-3D-033` | `apps/web/public/models/cutaways/cutaway-surge-tank-riser.glb` | Belahan vertikal tangki peredam memperlihatkan restricted orifice, riser tee, & kolom air berosilasi | `SubBConveyance.tsx` (saat inspeksi `comp-surge-tank` & glossary Water Hammer) |
| `W2-3D-034` | `apps/web/public/models/cutaways/cutaway-spiral-casing-180.glb` | Cangkang rumah keong terbelah rapi 180° horizontal+vertikal mengekspos stay ring & 20 wicket gates tanpa artefak hollow backface | `SubCTurbine.tsx` (saat `runnerMode === 'cross_section'` di `AnatomyToolbar.tsx:11` & `GenerationSimulatorPage.tsx:207`) |
| `W2-3D-035` | `apps/web/public/models/cutaways/cutaway-draft-tube-elbow.glb` | Irisan longitudinal draft tube siku menampilkan kerucut hisap atas, splitter pier tengah, & pelebaran difuser | `SubCTurbine.tsx` + `EnergyJourneyPage.tsx` Stage 09 (`stage-09-water-discharge`) |
| `W2-3D-036` | `apps/web/public/models/cutaways/cutaway-generator-barrel-closed-360.glb` | Varian cangkang penuh 360° tertutup (non-cutaway) untuk `comp-generator-housing` pada mode Normal penuh | `SubDGenerator.tsx` (toggle Normal tertutup vs Cutaway 180°) |
| `W2-3D-037` | `apps/web/public/models/cutaways/cutaway-gsu-transformer-tank.glb` | Tangki trafo GSU 11/132 kV terbelah memperlihatkan inti baja 3-kaki, belitan konsentris Δ/Y HV-LV, tap changer, & saluran minyak | `SubEElectrical.tsx` (saat `comp-step-up-transformer` dipilih / Stage 07 `stage-07-voltage-transformation`) |
| `W2-3D-038` | `apps/web/public/models/cutaways/cutaway-miv-spherical-body.glb` | Bodi katup bola utama (MIV) terbelah setengah mengekspos bola rotor berongga, seal servis, & seal pemeliharaan | `SubCTurbine.tsx` (saat inspeksi detail `comp-main-inlet-valve`) |

#### 13C. 4 Comparative Reference Hydro Turbine & Sub-Assembly 3D Models (`.glb`)
*Format: glTF 2.0 binary (`.glb`) skala 1:1 untuk mini-viewport perbandingan edukatif di Inspector & Technical Library.*

| ID Aset | Target File Path | Deskripsi Geometri | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-3D-039` | `apps/web/public/models/comparative/ref-turbine-pelton-wheel.glb` | Roda impuls Pelton (high-head) dengan 18 mangkuk ganda pembelah jet & 2 nosel jarum pembanding | `ComponentInspector.tsx:101–107` (tab Overview `comp-runner` — perbandingan Pelton vs Francis) & `TechnicalLibraryPage.tsx` |
| `W2-3D-040` | `apps/web/public/models/comparative/ref-turbine-kaplan-propeller.glb` | Runner aksial Kaplan (low-head) 5 sudu pitch-adjustable + hub hidrodinamis pembanding | `ComponentInspector.tsx:101–107` & `TechnicalLibraryPage.tsx` |
| `W2-3D-041` | `apps/web/public/models/comparative/ref-turbine-francis-quarter-slice.glb` | Irisan kuadran 90° runner Francis mengisolasi 4 sudu lengkung ganda agar lintasan radial-ke-aksial mudah dipelajari | `SubCTurbine.tsx` (opsi sub-mode `blade_inspection`) & `ComponentInspector.tsx` |
| `W2-3D-042` | `apps/web/public/models/comparative/ref-bearing-tilting-pad-exploded.glb` | Perakitan lengkap thrust bearing Kingsbury 12-pad terurai (collar, sepatu babbitt miring, tuas penyeimbang, lapisan film oli) | `ComponentInspector.tsx` (saat memilih `comp-bearings` tab `Principle` / `Construction`) |

#### 13D. 10 Auxiliary Mechanical, Hydraulic & Diagnostic 3D Assemblies (`.glb`)
*Format: glTF 2.0 binary (`.glb`), posisi mengikuti koordinat global DENRYU (`1 unit = 1 m`).*

| ID Aset | Target File Path | Deskripsi Geometri | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-3D-043` | `apps/web/public/models/aux-systems/aux-cavitation-vortex-rope.glb` | Mesh pusaran kavitasi heliks berongga (vortex rope) di bawah runner cone | `FlowVisualizers.tsx` + `GenerationSimulatorPage.tsx:205–214` (aktif saat warning `DEEP_PART_LOAD_CAVITATION_RISK`) |
| `W2-3D-044` | `apps/web/public/models/aux-systems/aux-governor-hpu-servomotors.glb` | Pasangan servomotor hidrolik penggerak regulating ring 20 wicket gates + kabinet akumulator oli tekanan tinggi | `SubCTurbine.tsx` (terhubung mekanis ke `comp-guide-vanes`, teranimasi mengikuti `guideVaneOpeningPct`) |
| `W2-3D-045` | `apps/web/public/models/aux-systems/aux-trash-rack-cleaning-machine.glb` | Mesin garuk pembersih saringan sampah (trash-rack rake gantry) beroda rel di puncak intake bendungan | `SubAReservoirDam.tsx` (konteks pemeliharaan `comp-trash-rack`) |
| `W2-3D-046` | `apps/web/public/models/aux-systems/aux-generator-co2-fire-bank.glb` | Baterai tabung pemadam api CO₂ tekanan tinggi & pipa header pelingkar di sisi barel generator | `SubDGenerator.tsx` (konteks keselamatan di samping `comp-generator-housing`) |
| `W2-3D-047` | `apps/web/public/models/aux-systems/aux-neutral-grounding-cubicle.glb` | Kubikel pentanahan netral generator (NGT/NGR) & surge arrestor tepat di sebelah boks terminal | `SubEElectrical.tsx` (bersebelahan dengan `comp-generator-terminal`) |
| `W2-3D-048` | `apps/web/public/models/aux-systems/aux-draft-tube-stoplog-gates.glb` | Balok pintu stoplog baja kembar & slot penahan pemeliharaan di bibir outlet draft tube | `SubFDischarge.tsx` (konteks dewatering pada `comp-draft-tube-outlet`) |
| `W2-3D-049` | `apps/web/public/models/aux-systems/aux-switchyard-earthing-switch.glb` | Sakelar pemisah & pentanahan 132 kV center-break + kolom CT/PT instrumen di gardu induk | `SubEElectrical.tsx` (melengkapi bay proteksi `comp-switchyard`) |
| `W2-3D-050` | `apps/web/public/models/aux-systems/aux-control-room-scada-console.glb` | Meja konsol operator SCADA ruang kontrol & dinding mimic diagram di galeri powerhouse sebagai pembanding skala manusia | `Powerhouse.tsx` (galeri elevasi atas menghadap hall generator) |
| `W2-3D-051` | `apps/web/public/models/aux-systems/aux-elevation-datum-pillars.glb` | Tiang mistar elevasi 3D vertikal berskala meter menandai `FSL`, `MOL`, `Z_runner`, dan `TWL` (`ΔZ = 85 m`) | `PlantScene.tsx` (tampil saat toggle `showLabels` aktif di `AnatomyToolbar.tsx:125–133`) |
| `W2-3D-052` | `apps/web/public/models/aux-systems/aux-cooling-water-strainer-pumps.glb` | Duplex automatic backwash strainer & pompa booster air pendingin ganda menuju radiator generator | `SubDGenerator.tsx` (terhubung ke pipa suplai `comp-cooling-system`) |

#### 13E. 4 Watertight 3D-Printable Educational Desk Models (`.stl`)
*Format: Binary `.stl` manifold watertight (tebal dinding minimum `1.6 mm` pasca-skala), siap cetak FDM/SLA untuk lab universitas & museum sains.*

| ID Aset | Target File Path | Spesifikasi Cetak | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| `W2-3D-053` | `docs/media/3d-print/print-francis-runner-15blade-1-20.stl` | Skala `1:20` (~Ø150 mm), trailing edge dipertebal `1.8 mm` agar tidak rapuh | Paket unduhan edukasi di `TechnicalLibraryPage.tsx` & `README.md` (alat peraga meja dosen/museum) |
| `W2-3D-054` | `docs/media/3d-print/print-spiral-casing-cutaway-1-50.stl` | Skala `1:50` (~180 mm) volute terbuka atas dengan dudukan pas bagi model runner | Paket cetak 3D pendamping di `docs/media/3d-print/` |
| `W2-3D-055` | `docs/media/3d-print/print-salient-rotor-24pole-1-30.stl` | Skala `1:30` (~Ø160 mm) cakram rotor 24-kutub menonjol siap cat dua warna | Alat peraga fisik kutub magnet di laboratorium teknik elektro |
| `W2-3D-056` | `docs/media/3d-print/print-denryu-plant-relief-plaque.stl` | Plakat bas-relief penampang longitudinal seluruh PLTA (`220×110×14 mm`) | Alat peraga taktil museum sains & aksesibilitas tunanetra (tactile exhibit) |

---

### KATEGORI 14: Ekspansi Material PBR (12 Set Material Khusus), 7 Diagnostic Overlays & 10 Decal Industri Baru (`54 file`)

> **Celah yang Ditutup:** Gelombang 1 memiliki 22 set PBR umum dan 13 decal. Analisis detail `constructionAndMaterials` di `data/component-metadata/components.json` mengungkap **12 material industri spesifik** yang belum dibuat, **7 peta overlay diagnostik/kerusakan** untuk mode simulasi & tab *Failure & Maint.*, serta **10 decal papan teknis baru** yang tidak ada di Gelombang 1.

#### 14A. 11 Set Material PBR Khusus Tambahan (`33 file`: masing-masing `albedo.png`, `normal.png`, `orm.png`, `1024×1024` seamless tileable)

| ID Aset | Direktori Target (`apps/web/public/textures/pbr-ext/...`) | File (3×) | Deskripsi Material | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-PBR-001` | `babbitt-bearing-alloy/` | `albedo`, `normal`, `orm` | Logam putih Babbitt (Sn-Sb-Cu) halus satin pada permukaan bantalan sepatu miring | `SubDGenerator.tsx` (`comp-bearings`), `ref-bearing-tilting-pad-exploded.glb` |
| `W2-PBR-002` | `nomex-mica-slot-insulation/` | `albedo`, `normal`, `orm` | Lapisan isolasi lembaran Nomex/mika-epoksi Kelas F kuning-krem berserat pada slot belitan | `SubDGenerator.tsx` (`comp-field-winding`, `comp-stator-winding`) |
| `W2-PBR-003` | `kraft-oil-paper-insulation/` | `albedo`, `normal`, `orm` | Kertas selulosa Kraft pressboard terendam minyak mineral cokelat keemasan untuk kumparan trafo | `SubEElectrical.tsx` (`cutaway-gsu-transformer-tank.glb`) |
| `W2-PBR-004` | `elastomer-jseal-rubber/` | `albedo`, `normal`, `orm` | Karet neoprena cetak hitam matte (roughness ~0.78) untuk seal pintu air & katup | `SubAReservoirDam.tsx` (`comp-intake-gate`), `SubCTurbine.tsx` (`comp-main-inlet-valve`) |
| `W2-PBR-005` | `compressible-cork-wrap/` | `albedo`, `normal`, `orm` | Lapisan selubung gabus/busa kompresibel pembungkus setengah atas rumah keong sebelum cor beton | `SubCTurbine.tsx` (`cutaway-spiral-casing-180.glb`) |
| `W2-PBR-006` | `silver-plated-copper-bus/` | `albedo`, `normal`, `orm` | Tembaga berlapis perak mengilap (metalness 0.98) pada lug baut terminal generator | `SubEElectrical.tsx` (`comp-generator-terminal`) |
| `W2-PBR-007` | `carbon-graphite-brush/` | `albedo`, `normal`, `orm` | Blok sikat karbon-grafit gelap berpori halus pada slip-ring eksitasi | `SubDGenerator.tsx` (`comp-excitation-system`) |
| `W2-PBR-008` | `bronze-trunnion-bushing/` | `albedo`, `normal`, `orm` | Perunggu aluminium swa-pelumas dengan titik-titik grafit padat pada poros pivot guide vane | `SubCTurbine.tsx` (`comp-guide-vanes`, `comp-main-inlet-valve`) |
| `W2-PBR-009` | `acoustic-foam-liner/` | `albedo`, `normal`, `orm` | Panel akustik berlubang peredam kebisingan 50 Hz di dinding dalam rumah generator | `SubDGenerator.tsx` (`comp-generator-housing`) |
| `W2-PBR-010` | `stainless-labyrinth-grooves/` | `albedo`, `normal`, `orm` | Alur melingkar mesin bubut presisi tinggi untuk seal labirin mahkota & sabuk runner | `SubCTurbine.tsx` (`comp-runner` upper/lower seal bands) |
| `W2-PBR-011` | `diamond-treadplate-steel/` | `albedo`, `normal`, `orm` | Pelat baja kembang anti-selip (checkered diamond plate) untuk lantai kerja & tangga | `Powerhouse.tsx` (`env-powerhouse-floor-deck`, platform inspeksi) |

#### 14B. 1 Set Material PBR Alpha-Cutout (`4 file`: `albedo.png`, `normal.png`, `orm.png`, `alpha.png`)

| ID Aset | Direktori Target (`apps/web/public/textures/pbr-ext/...`) | File (4×) | Deskripsi Material | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-PBR-012` | `chainlink-wire-fence/` | `albedo`, `normal`, `orm`, `alpha` | Anyaman kawat harmonika galvanis berlubang presisi dengan alpha cutout tajam | `SubEElectrical.tsx` (`env-switchyard-fence-gate.glb`) |

#### 14C. 7 Diagnostic, Failure-Mode & Simulation-State Overlay Maps (`7 file`, `apps/web/public/textures/overlays/`)

| ID Aset | Target File Path | Format & Ukuran | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-OVR-001` | `apps/web/public/textures/overlays/overlay-concrete-asr-crack-mask.png` | PNG RGBA `1024×1024` | Pola retak peta Alkali-Silica Reaction (ASR) & rembesan kapur untuk mode edukasi kerusakan bendungan | `SubAReservoirDam.tsx` (overlay opsional tab `Failure & Maint.` `comp-dam`) |
| `W2-OVR-002` | `apps/web/public/textures/overlays/overlay-biofouling-trashrack-debris.png` | PNG RGBA `1024×1024` | Akumulasi lumut & serpihan kayu tersangkut pada kisi untuk ilustrasi head-loss penyumbatan | `SubAReservoirDam.tsx` (overlay opsional `comp-trash-rack`) |
| `W2-OVR-003` | `apps/web/public/textures/overlays/overlay-transformer-thermal-ir.png` | PNG RGB `1024×1024` | Peta gradien termal IR (biru→kuning→merah) menunjukkan titik panas puncak belitan GSU | `SubEElectrical.tsx` (aktif saat inspeksi termal / Scenario D & E `POWER_CEILING_CLAMPED`) |
| `W2-OVR-004` | `apps/web/public/textures/overlays/overlay-stator-corona-uv-glow.png` | PNG RGBA `1024×1024` | Overlay emisi lucutan parsial (corona UV biru-violet halus) pada ujung belitan stator | `SubDGenerator.tsx` (ilustrasi mode kegagalan isolasi `comp-stator-winding`) |
| `W2-OVR-005` | `apps/web/public/textures/overlays/overlay-bearing-oil-film-wedge.png` | PNG RGB `512×512` | Peta distribusi tekanan hidrodinamis baji oli di sepanjang sepatu tilting-pad | `ref-bearing-tilting-pad-exploded.glb` & `SubDGenerator.tsx` (`comp-bearings`) |
| `W2-OVR-006` | `apps/web/public/textures/overlays/overlay-velocity-magnitude-1d-lut.png` | PNG RGB `256×16` | LUT 1D peta warna kecepatan aliran laminar→turbulen (terpisah dari `pressure-gradient-lut.png` Gelombang 1) | `FlowVisualizers.tsx` (pewarnaan streamline berdasarkan `actualFlowRateM3s`) |
| `W2-OVR-007` | `apps/web/public/textures/overlays/overlay-efficiency-zone-1d-lut.png` | PNG RGB `256×16` | LUT 1D pemetaan zona efisiensi (kavitasi merah → transisi amber → BEP cyan/hijau) | `FlowVisualizers.tsx` + shader permukaan runner saat simulasi aktif |

#### 14D. 10 Decal Papan Nama, Mistar Elevasi & Stensil Industri Baru (`10 file`, `apps/web/public/textures/decals/`)
*(100% baru — tidak tumpang tindih dengan 13 decal Gelombang 1)*

| ID Aset | Target File Path | Format & Ukuran | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-DEC-001` | `apps/web/public/textures/decals/decal-surge-tank-level-staff.png` | PNG RGBA `512×1024` | Mistar tinggi muka air `EL +60 m .. +95 m` di dinding dalam tangki peredam | `SubBConveyance.tsx` (`cutaway-surge-tank-riser.glb`) |
| `W2-DEC-002` | `apps/web/public/textures/decals/decal-trash-rack-depth-markers.png` | PNG RGBA `512×1024` | Penanda kedalaman air terendam (meter) pada pilar beton menara intake | `SubAReservoirDam.tsx` (`comp-water-intake` / `comp-trash-rack`) |
| `W2-DEC-003` | `apps/web/public/textures/decals/decal-tailrace-twl-staff.png` | PNG RGBA `512×1024` | Mistar elevasi tailwater (`TWL 0.0 m .. +6.0 m`) pada dinding outlet | `SubFDischarge.tsx` (`comp-draft-tube-outlet`) |
| `W2-DEC-004` | `apps/web/public/textures/decals/decal-miv-position-dial.png` | PNG RGBA `512×512` | Pelat indikator posisi sudut katup `0° CLOSED — 90° OPEN` pada bodi MIV | `SubCTurbine.tsx` (`comp-main-inlet-valve`) |
| `W2-DEC-005` | `apps/web/public/textures/decals/decal-breaker-status-flags.png` | PNG RGBA `1024×512` | Pelat indikator status mekanis `OPEN / CLOSED` + manometer gas SF₆ pada pemutus tenaga | `SubEElectrical.tsx` (`comp-circuit-breaker`) |
| `W2-DEC-006` | `apps/web/public/textures/decals/decal-dam-survey-benchmark.png` | PNG RGBA `512×512` | Plakat perunggu benchmark geodesi puncak bendungan `DENRYU DAM · CREST EL. +95.0 m` | `SubAReservoirDam.tsx` (`comp-dam` walkway crest) |
| `W2-DEC-007` | `apps/web/public/textures/decals/decal-co2-fire-warning-plate.png` | PNG RGBA `1024×512` | Rambu keselamatan `CAUTION: AUTOMATIC CO₂ DISCHARGE — EVACUATE BARREL` | `SubDGenerator.tsx` (`aux-generator-co2-fire-bank.glb`) |
| `W2-DEC-008` | `apps/web/public/textures/decals/decal-governor-oil-pressure-gauge.png` | PNG RGBA `1024×512` | Panel manometer tekanan oli governor `40 BAR NOMINAL · SERVO STROKE %` | `SubCTurbine.tsx` (`aux-governor-hpu-servomotors.glb`) |
| `W2-DEC-009` | `apps/web/public/textures/decals/decal-stoplog-bay-numbering.png` | PNG RGBA `1024×512` | Stensil beton `DRAFT TUBE BAY 01 / BAY 02 · MAX STOPLOG LOAD 18t` | `SubFDischarge.tsx` (`comp-draft-tube-outlet`) |
| `W2-DEC-010` | `apps/web/public/textures/decals/decal-switchyard-bay-mimic-id.png` | PNG RGBA `1024×512` | Pelat identifikasi portal gardu induk `BAY 01 · 132 kV OUTGOING · DENRYU UNIT-01` | `SubEElectrical.tsx` (`comp-switchyard`, `comp-transmission-line`) |

---

### KATEGORI 15: MatCap Inspection Spheres, Color-Grading / Accessibility LUTs, Classroom HDRI & Skyboxes (`18 file`)

> **Celah yang Ditutup:** Memungkinkan mode inspeksi teknis CAD (Clay, Zebra Curvature untuk verifikasi kelengkungan ganda sudu Francis, X-Ray Ghost), proyektor kelas terang (Persona P4), serta dukungan aksesibilitas buta warna pada viewport 3D.

#### 15A. 6 Engineering Inspection MatCap Spheres (`.png` `512×512` dalam `apps/web/public/textures/matcaps/`)

| ID Aset | Target File Path | Deskripsi Visual | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-MAT-001` | `apps/web/public/textures/matcaps/matcap-cad-clay-studio.png` | MatCap tanah liat keramik netral untuk inspeksi siluet geometri murni tanpa distraksi tekstur | `PlantScene.tsx` / `ComponentGroup.tsx` (mode inspeksi CAD Clay) |
| `W2-MAT-002` | `apps/web/public/textures/matcaps/matcap-blueprint-cyan-rim.png` | Inti navy gelap `#0B1016` dengan tepian Fresnel cyan `#36C5D9` bergaya blueprint teknik | `PlantScene.tsx` (mode Blueprint X-Ray) |
| `W2-MAT-003` | `apps/web/public/textures/matcaps/matcap-zebra-curvature-check.png` | Garis refleksi zebra hitam-putih kontras tinggi untuk mengaudit kelengkungan G2 sudu Francis | `SubCTurbine.tsx` (opsi diagnostik pada `runnerMode === 'blade_inspection'`) |
| `W2-MAT-004` | `apps/web/public/textures/matcaps/matcap-xray-ghost-shell.png` | Tampilan kaca transparan Fresnel putih-biru ringan untuk cangkang cutaway | `ComponentGroup.tsx` (fallback hemat GPU untuk `transparentIds`) |
| `W2-MAT-005` | `apps/web/public/textures/matcaps/matcap-thermal-falsecolor.png` | Skema warna ilmiah Inferno/Viridis untuk visualisasi inspeksi panas generator/trafo | `PlantScene.tsx` (mode Thermal Diagnostic) |
| `W2-MAT-006` | `apps/web/public/textures/matcaps/matcap-brushed-stainless-studio.png` | Refleksi baja tahan karat baked zero-light-cost untuk perangkat mobile low-end | `SubCTurbine.tsx` (pengganti PBR mahal saat GPU terbatas) |

#### 15B. 5 Color-Grading & Colorblind Accessibility LUTs (`apps/web/public/textures/luts/`)

| ID Aset | Target File Path | Format & Spesifikasi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-LUT-001` | `apps/web/public/textures/luts/lut-dark-museum-filmic.cube` | 3D LUT `.cube` `33×33×33` roll-off ACES halus menjaga kedalaman museum `#0B1016` | `PlantScene.tsx` (post-processing opsional tone-mapping) |
| `W2-LUT-002` | `apps/web/public/textures/luts/lut-projector-classroom-boost.cube` | 3D LUT `.cube` `33×33×33` mengangkat midtone + kontras khusus layar proyektor ruang kuliah terang | `uiStore.ts` + `PlantScene.tsx` (mode Presentasi Kelas — Persona P4) |
| `W2-LUT-003` | `apps/web/public/textures/luts/lut-colorblind-deuteranopia-safe.png` | Hald/strip LUT `256×16` pemetaan aman Deuteranopia (Okabe-Ito) | `uiStore.ts` + `PlantScene.tsx` (opsi aksesibilitas warna) |
| `W2-LUT-004` | `apps/web/public/textures/luts/lut-colorblind-protanopia-safe.png` | Hald/strip LUT `256×16` pemetaan aman Protanopia | `uiStore.ts` + `PlantScene.tsx` |
| `W2-LUT-005` | `apps/web/public/textures/luts/lut-colorblind-tritanopia-safe.png` | Hald/strip LUT `256×16` pemetaan aman Tritanopia | `uiStore.ts` + `PlantScene.tsx` |

#### 15C. 3 Additional Environment Lighting HDRIs (`.hdr` `1024×512` dalam `apps/web/public/env/`)
*(Melengkapi 4 HDRI Gelombang 1: dark-studio-lab, turbine-hall, blade-inspection, twilight-gorge)*

| ID Aset | Target File Path | Deskripsi Pencahayaan | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-ENV-001` | `apps/web/public/env/denryu-classroom-daylight-bright.hdr` | Studio terang lab teknik dengan softbox tinggi untuk keterbacaan maksimum di proyektor ruang kelas | `StudioLighting.tsx` (preset Projector / Bright Lab Mode) |
| `W2-ENV-002` | `apps/web/public/env/denryu-overcast-hydro-valley.hdr` | Langit mendung lembah pegunungan berawan merata agar permukaan air bendungan & beton tampak fotorealistis | `StudioLighting.tsx` (preset `cam-preset-dam-overview` / Stage 01) |
| `W2-ENV-003` | `apps/web/public/env/denryu-high-contrast-rim-only.hdr` | Cahaya tepi ganda gelap (dual rim light) untuk memaksimalkan pemisahan bentuk 15 sudu Francis & rotor | `StudioLighting.tsx` (preset `cam-preset-blade-inspection` / isolasi komponen) |

#### 15D. 4 Equirectangular Skybox Backdrops (`.webp` `2048×1024` dalam `apps/web/public/env/skyboxes/`)

| ID Aset | Target File Path | Deskripsi Latar Kubah 360° | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-SKY-001` | `apps/web/public/env/skyboxes/skybox-alpine-valley-dusk.webp` | Siluet pegunungan lembah senja tenang & redup di balik waduk dan bendungan | `PlantScene.tsx` (`OverviewPage` & `EnergyJourneyPage` Stage 01/09) |
| `W2-SKY-002` | `apps/web/public/env/skyboxes/skybox-engineering-dark-dome.webp` | Kubah gelap radial teknik dengan garis azimuth halus dan penanda kompas horizon | `PlantScene.tsx` (default `PlantAnatomyPage` agar fokus penuh pada 36 komponen) |
| `W2-SKY-003` | `apps/web/public/env/skyboxes/skybox-daylight-watershed.webp` | Latar daerah aliran sungai siang hari cerah untuk mode Presentasi Kelas | `PlantScene.tsx` (pasangan `denryu-classroom-daylight-bright.hdr`) |
| `W2-SKY-004` | `apps/web/public/env/skyboxes/skybox-grid-horizon-night.webp` | Cakrawala malam halus dengan koridor transmisi jarak jauh di belakang switchyard | `PlantScene.tsx` (`cam-preset-switchyard-grid` / Stage 08) |

---

### KATEGORI 16: Aset 3D Viewport Helpers (ViewCube, Spatial HUD Markers) & 6 Custom GLSL Shaders Lanjutan (`22 file`)

> **Celah yang Ditutup:** Gelombang 1 baru memiliki 3 shader dasar (`denryu-water-surface`, `denryu-energy-streamline`, `denryu-selection-fresnel`). Gelombang 2 menambahkan gizmo orientasi **ViewCube 6 sisi**, **10 sprite/marker HUD spasial 3D** (termasuk kutub magnet N/S 24-pole dan busur sudut wicket gate), serta **6 shader GLSL lanjutan**.

#### 16A. 6 ViewCube Orientation Gizmo Face Textures (`.png` `256×256` dalam `apps/web/public/textures/gizmo/`)

| ID Aset | Target File Path | Label Sisi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-GIZ-001` | `apps/web/public/textures/gizmo/viewcube-face-front-upstream.png` | `-X UPSTREAM` (Reservoir) | `PlantScene.tsx` (sudut kanan-bawah 3D Orientation Gizmo / ViewCube) |
| `W2-GIZ-002` | `apps/web/public/textures/gizmo/viewcube-face-back-downstream.png` | `+X DOWNSTREAM` (Tailrace) | `PlantScene.tsx` (ViewCube sisi `+X`) |
| `W2-GIZ-003` | `apps/web/public/textures/gizmo/viewcube-face-top-plan.png` | `+Y TOP / PLAN` | `PlantScene.tsx` (ViewCube sisi `+Y`) |
| `W2-GIZ-004` | `apps/web/public/textures/gizmo/viewcube-face-bottom-sub.png` | `-Y DRAFT / SUB` | `PlantScene.tsx` (ViewCube sisi `-Y`) |
| `W2-GIZ-005` | `apps/web/public/textures/gizmo/viewcube-face-left-north.png` | `-Z GALLERY` | `PlantScene.tsx` (ViewCube sisi `-Z`) |
| `W2-GIZ-006` | `apps/web/public/textures/gizmo/viewcube-face-right-south.png` | `+Z YARD` | `PlantScene.tsx` (ViewCube sisi `+Z`) |

#### 16B. 10 Spatial 3D HUD Markers & Engineering Glyphs (`apps/web/public/textures/hud-3d/`)

| ID Aset | Target File Path | Format & Ukuran | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-HUD-001` | `apps/web/public/textures/hud-3d/marker-pin-selected-ring.png` | PNG RGBA `256×256` | Reticle cincin seleksi presisi untuk menandai anchor komponen terpilih | `PlantScene.tsx` / `ComponentGroup.tsx` (`selectedComponentId`) |
| `W2-HUD-002` | `apps/web/public/textures/hud-3d/marker-pin-warning-pulse.png` | PNG RGBA `256×256` | Cincin peringatan amber/merah untuk menyorot `affectedComponents` dari simulasi | `GenerationSimulatorPage.tsx:176` + `PlantScene.tsx` |
| `W2-HUD-003` | `apps/web/public/textures/hud-3d/marker-pin-stage-active.png` | PNG RGBA `256×256` | Penanda halo bernomor untuk komponen aktif pada setiap tahap Energy Journey | `EnergyJourneyPage.tsx:106–114` + `PlantScene.tsx` |
| `W2-HUD-004` | `apps/web/public/textures/hud-3d/marker-datum-fsl-flag.svg` | SVG | Bendera datum elevasi muka air waduk (`FSL / Z_hw`) | `PlantScene.tsx` (`showLabels` + `aux-elevation-datum-pillars.glb`) |
| `W2-HUD-005` | `apps/web/public/textures/hud-3d/marker-datum-twl-flag.svg` | SVG | Bendera datum elevasi tailwater (`TWL / Z_tw`) | `PlantScene.tsx` (`showLabels` + `SubFDischarge.tsx`) |
| `W2-HUD-006` | `apps/web/public/textures/hud-3d/marker-datum-net-head-bracket.svg` | SVG | Kurung dimensi vertikal `H = 85.0 m NET HEAD` antara waduk dan runner | `PlantScene.tsx` (Stage 01 & `cam-preset-conveyance-profile`) |
| `W2-HUD-007` | `apps/web/public/textures/hud-3d/marker-rotation-cw-ring.png` | PNG RGBA `512×512` | Cincin panah melingkar arah putar poros sinkron `250 rpm` | `SubDGenerator.tsx` (`comp-main-shaft`, Stage 05 `stage-05-mechanical-transmission`) |
| `W2-HUD-008` | `apps/web/public/textures/hud-3d/marker-explode-axis-arrow.png` | PNG RGBA `512×64` | Garis sumbu putus-putus & panah vektor ledakan perakitan (exploded assembly ray) | `ComponentGroup.tsx` (tampil saat `explodeFactor > 0` atau `runnerMode === 'exploded'`) |
| `W2-HUD-009` | `apps/web/public/textures/hud-3d/marker-magnetic-pole-ns-badge.png` | PNG RGBA `512×256` | Sprite label kutub magnet bergantian `N / S` (24 kutub) pada permukaan rotor | `SubDGenerator.tsx` (`comp-rotor`, Stage 06 `stage-06-electrical-generation`) |
| `W2-HUD-010` | `apps/web/public/textures/hud-3d/marker-wicket-angle-arc.png` | PNG RGBA `512×512` | Busur derajat transparan di sekeliling ring 20 wicket gate menampilkan bukaan `u_gv %` | `SubCTurbine.tsx` (`comp-guide-vanes`, terhubung ke `guideVaneOpeningPct`) |

#### 16C. 6 Custom GLSL Shaders Lanjutan (`.glsl` dalam `apps/web/public/shaders/`)

| ID Aset | Target File Path | Uniforms Utama | Deskripsi Efek | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- | --- |
| `W2-SHD-001` | `apps/web/public/shaders/denryu-cavitation-vortex.glsl` | `uTime`, `uFlowRatioBep`, `uIntensity` | Shader pusaran uap heliks + derau gelembung turbulen yang muncul otomatis saat `Q/Q_BEP < 0.45` | `FlowVisualizers.tsx` (`aux-cavitation-vortex-rope.glb`) |
| `W2-SHD-002` | `apps/web/public/shaders/denryu-xray-blueprint-cutaway.glsl` | `uRimColor`, `uOpacity`, `uGridScale` | Ghost-shell Fresnel + garis elevasi halus untuk cangkang transparan tanpa menenggelamkan interior | `ComponentGroup.tsx` (`transparentIds` di `EnergyJourneyPage` & `GenerationSimulatorPage`) |
| `W2-SHD-003` | `apps/web/public/shaders/denryu-thermal-ir-hotspot.glsl` | `uLossMW`, `uMaxMW`, `uThermalLut` | Shader pemetaan termal dinamis dikendalikan oleh `generatorLossW` / `turbineLossW` | `SubDGenerator.tsx` & `SubEElectrical.tsx` (mode inspeksi termal) |
| `W2-SHD-004` | `apps/web/public/shaders/denryu-zebra-curvature.glsl` | `uStripeFreq`, `uAxis` | Shader refleksi garis zebra analitik untuk memverifikasi kelengkungan kontinu 15 sudu Francis | `SubCTurbine.tsx` (`comp-runner-blades` mode `blade_inspection`) |
| `W2-SHD-005` | `apps/web/public/shaders/denryu-em-airgap-flux.glsl` | `uTime`, `uOmegaRadS`, `uPolePairs` | Gelombang fluks magnetik 12 pasang kutub berputar di celah udara rotor–stator sinkron `angularSpeedRadS` | `FlowVisualizers.tsx` + `SubDGenerator.tsx` (Stage 06 & Simulator) |
| `W2-SHD-006` | `apps/web/public/shaders/denryu-section-cut-cap.glsl` | `uClipPlane`, `uHatchTex`, `uRimColor` | Shader penutup bidang potong (stencil cap) bergaris arsir teknik 45° + rim cyan menyala | `PlantScene.tsx` (`AnatomyToolbar.tsx:74–111` saat `sectionCut.enabled`) |

---

### KATEGORI 17: Visualisasi 2D Lanjutan — 6 Subsystem 2D Cutaways, 36-Edge Relationship Graph, Light/HC Schematics, 7 Chain Cards, 5 Engineering Diagrams & 36 Component Plant Context Locators (`57 file`)

> **Celah yang Ditutup:** Memberikan kemampuan zoom-in 2D per subsistem di `PlantSchematic2DFallback.tsx`, graf jaringan lengkap 36 relasi dari `relationships.json`, 7 kartu alur konversi khusus `OverviewPage.tsx:16–24`, diagram segitiga kecepatan Euler + Sankey kuantitatif 50 MW, serta **36 mini-peta lokasi konteks** di `ComponentInspector.tsx:88–93`.

#### 17A. 6 Detailed Subsystem Zoom-In 2D Cutaway Interactive SVGs (`apps/web/public/images/schematics/subsystems/`)
*Setiap file memakai layer `<g id="comp-...">` identik dengan `ComponentId` agar dapat langsung diberi event klik & highlight!*

| ID Aset | Target File Path | Cakupan Komponen | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-2D-001` | `apps/web/public/images/schematics/subsystems/schematic-sub-a-reservoir-dam.svg` | 6 komponen Subsistem A (waduk, bendungan, spillway, trash rack, intake, gate) | `PlantSchematic2DFallback.tsx` (zoom Subsistem A) & `OverviewPage.tsx:213` |
| `W2-2D-002` | `apps/web/public/images/schematics/subsystems/schematic-sub-b-conveyance.svg` | 4 komponen Subsistem B (headrace, pressure tunnel, surge tank, penstock) | `PlantSchematic2DFallback.tsx` (zoom Subsistem B) |
| `W2-2D-003` | `apps/web/public/images/schematics/subsystems/schematic-sub-c-francis-turbine.svg` | 7 komponen Subsistem C (MIV, volute, stay/guide vanes, runner, blades, draft tube) | `PlantSchematic2DFallback.tsx` (zoom Subsistem C) |
| `W2-2D-004` | `apps/web/public/images/schematics/subsystems/schematic-sub-d-synchronous-generator.svg` | 9 komponen Subsistem D (shaft, bearings, rotor, stator, windings, housing, exciter, coolers) | `PlantSchematic2DFallback.tsx` (zoom Subsistem D) |
| `W2-2D-005` | `apps/web/public/images/schematics/subsystems/schematic-sub-e-electrical-transmission.svg` | 7 komponen Subsistem E (terminals, busbar, breaker, GSU, switchyard, HV line, grid) | `PlantSchematic2DFallback.tsx` (zoom Subsistem E) |
| `W2-2D-006` | `apps/web/public/images/schematics/subsystems/schematic-sub-f-discharge.svg` | 3 komponen Subsistem F (draft tube outlet, tailrace, downstream river) | `PlantSchematic2DFallback.tsx` (zoom Subsistem F) |

#### 17B. 3 Master System Graph & Theme-Variant 2D Schematics (`apps/web/public/images/schematics/`)

| ID Aset | Target File Path | Spesifikasi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-2D-007` | `apps/web/public/images/schematics/component-relationship-graph-36.svg` | SVG `1600×900` graf terarah seluruh **36 simpul komponen & 36 sisi relasi** dari `data/component-metadata/relationships.json` (6 warna jenis relasi: hydraulic, mechanical, electromagnetic, electrical, structural, thermal) | `ComponentInspector.tsx:194–277` (tab `Relations` — tombol lihat peta sistem penuh) & `TechnicalLibraryPage.tsx` |
| `W2-2D-008` | `apps/web/public/images/schematics/plant-cross-section-2d-light-print.svg` | SVG `1000×410` (rasio identik `PlantSchematic2DFallback.tsx:124`) latar putih garis tinta CAD hitam-biru untuk proyektor terang & cetak PDF | `PlantSchematic2DFallback.tsx` (mode Light / Print) |
| `W2-2D-009` | `apps/web/public/images/schematics/plant-cross-section-2d-high-contrast.svg` | SVG `1000×410` kontras WCAG AAA (`>= 7:1`) + pola arsir & palet Okabe-Ito aman buta warna | `PlantSchematic2DFallback.tsx` (mode High-Contrast / A11y) |

#### 17C. 7 Overview Conversion-Chain Milestone Cards (`apps/web/public/images/overview/`)
*Dipetakan 1-ke-1 dengan array `CONVERSION_CHAIN` di `apps/web/src/features/overview/OverviewPage.tsx:16–24` (berbeda dari 9 Stage di Energy Journey!).*

| ID Aset | Target File Path | Step `OverviewPage.tsx` | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-2D-010` | `apps/web/public/images/overview/chain-01-water-source.svg` | `01 Water Source` (`comp-reservoir`) | `OverviewPage.tsx:183–198` (ilustrasi header kartu strip 7 langkah) |
| `W2-2D-011` | `apps/web/public/images/overview/chain-02-water-intake.svg` | `02 Water Intake` (`comp-water-intake`) | `OverviewPage.tsx:183–198` |
| `W2-2D-012` | `apps/web/public/images/overview/chain-03-conveyance.svg` | `03 Conveyance` (`comp-penstock`) | `OverviewPage.tsx:183–198` |
| `W2-2D-013` | `apps/web/public/images/overview/chain-04-francis-turbine.svg` | `04 Francis Turbine` (`comp-runner`) | `OverviewPage.tsx:183–198` |
| `W2-2D-014` | `apps/web/public/images/overview/chain-05-generator.svg` | `05 Generator` (`comp-rotor`) | `OverviewPage.tsx:183–198` |
| `W2-2D-015` | `apps/web/public/images/overview/chain-06-electrical-output.svg` | `06 Electrical Output` (`comp-step-up-transformer`) | `OverviewPage.tsx:183–198` |
| `W2-2D-016` | `apps/web/public/images/overview/chain-07-water-discharge.svg` | `07 Water Discharge` (`comp-tailrace`) | `OverviewPage.tsx:183–198` |

#### 17D. 5 Deep Engineering Process & Physics Diagrams (`apps/web/public/images/diagrams/`)

| ID Aset | Target File Path | Deskripsi Teknis | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-2D-017` | `apps/web/public/images/diagrams/diagram-francis-velocity-triangles.svg` | Segitiga kecepatan Euler masuk ($\vec{c}_1, \vec{u}_1, \vec{w}_1$) & keluar ($\vec{c}_2, \vec{u}_2, \vec{w}_2$) untuk kondisi BEP (zero exit swirl), Part Load, & High Flow | `ComponentInspector.tsx` (`comp-runner-blades` tab `Principle`) & `EnergyJourneyPage.tsx` Stage 04 |
| `W2-2D-018` | `apps/web/public/images/diagrams/diagram-sankey-nominal-50mw.svg` | Diagram Sankey kuantitatif Scenario A: `50.01 MW` Hidrolik → `-4.09 MW` Rugi Turbin → `45.93 MW` Poros → `-1.38 MW` Rugi Generator → `44.55 MW` Elektrik (`89.08%`) | `EngineeringInsightsPage.tsx:229–272` & `TechnicalLibraryPage.tsx` |
| `W2-2D-019` | `apps/web/public/images/diagrams/diagram-wicket-gate-kinematics.svg` | Diagram kinematika tampak atas 20 wicket gate, regulating ring, pin pengaman (shear pin), & sudut bukaan `0% / 50% / 82% / 100%` | `ComponentInspector.tsx` (`comp-guide-vanes` tab `Operation`) |
| `W2-2D-020` | `apps/web/public/images/diagrams/diagram-salient-pole-24-emf.svg` | Diagram fluks magnetik 24 kutub N-S melintasi celah udara + gelombang sinus GGL 3-fasa 120° pada `50 Hz / 250 rpm` | `ComponentInspector.tsx` (`comp-rotor`, `comp-stator-winding`) & `EnergyJourneyPage.tsx` Stage 06 |
| `W2-2D-021` | `apps/web/public/images/diagrams/diagram-draft-tube-pressure-recovery.svg` | Profil tekanan-kecepatan Bernoulli sepanjang draft tube dari bibir runner hingga tailrace menampilkan batas tekanan uap kavitasi $p_v$ | `ComponentInspector.tsx` (`comp-draft-tube` tab `Principle`) & `EnergyJourneyPage.tsx` Stage 09 |

#### 17E. 36 Component Plant-Context Locator Mini-Maps (`apps/web/public/images/locators/`)
*Format: SVG `320×110` ringan (`~3 KB`/file). Menampilkan siluet monokrom seluruh PLTA DENRYU dengan **hanya 1 komponen aktif** yang disorot cyan `#36C5D9` + panah indikator elevasi. Dipasang di `ComponentInspector.tsx:88–93` tepat di bawah subjudul **"Physical Location"** agar pengguna yang sedang zoom-in ketat pada 1 komponen selalu tahu di mana posisinya di keseluruhan PLTA.*

| Range ID Aset | Pola Target File Path (`apps/web/public/images/locators/locator-<componentId>.svg`) | Daftar 36 File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-LOC-001` – `W2-LOC-006` | Subsistem A (`6 file`) | `locator-comp-reservoir.svg`, `locator-comp-dam.svg`, `locator-comp-spillway.svg`, `locator-comp-trash-rack.svg`, `locator-comp-water-intake.svg`, `locator-comp-intake-gate.svg` | `ComponentInspector.tsx:88–93` (`activeTab === 'overview'`) |
| `W2-LOC-007` – `W2-LOC-010` | Subsistem B (`4 file`) | `locator-comp-headrace.svg`, `locator-comp-pressure-tunnel.svg`, `locator-comp-surge-tank.svg`, `locator-comp-penstock.svg` | `ComponentInspector.tsx:88–93` |
| `W2-LOC-011` – `W2-LOC-017` | Subsistem C (`7 file`) | `locator-comp-main-inlet-valve.svg`, `locator-comp-spiral-casing.svg`, `locator-comp-stay-vanes.svg`, `locator-comp-guide-vanes.svg`, `locator-comp-runner.svg`, `locator-comp-runner-blades.svg`, `locator-comp-draft-tube.svg` | `ComponentInspector.tsx:88–93` |
| `W2-LOC-018` – `W2-LOC-026` | Subsistem D (`9 file`) | `locator-comp-main-shaft.svg`, `locator-comp-bearings.svg`, `locator-comp-rotor.svg`, `locator-comp-stator.svg`, `locator-comp-stator-winding.svg`, `locator-comp-field-winding.svg`, `locator-comp-generator-housing.svg`, `locator-comp-excitation-system.svg`, `locator-comp-cooling-system.svg` | `ComponentInspector.tsx:88–93` |
| `W2-LOC-027` – `W2-LOC-033` | Subsistem E (`7 file`) | `locator-comp-generator-terminal.svg`, `locator-comp-busbar.svg`, `locator-comp-circuit-breaker.svg`, `locator-comp-step-up-transformer.svg`, `locator-comp-switchyard.svg`, `locator-comp-transmission-line.svg`, `locator-comp-electrical-grid.svg` | `ComponentInspector.tsx:88–93` |
| `W2-LOC-034` – `W2-LOC-036` | Subsistem F (`3 file`) | `locator-comp-draft-tube-outlet.svg`, `locator-comp-tailrace.svg`, `locator-comp-downstream-channel.svg` | `ComponentInspector.tsx:88–93` |

---

### KATEGORI 18: Diagram Engineering Insights, Kurva Fisika Analitik, Batasan Model & 7 Kartu Referensi Standar (`29 file`)

> **Celah yang Ditutup:** Menghadirkan ilustrasi visual 1-ke-1 untuk **8 aturan diagnostik** di `insightsEngine.ts`, **4 kurva sensitivity sweep + emblem paritas Rust↔Python** di `EngineeringInsightsPage.tsx`, **5 grafik karakteristik fisika** dari `SIMULATION_SPEC.md`, **4 kartu asumsi model**, serta **7 kartu standar internasional & buku teks** di `glossary-and-refs.json`.

#### 18A. 8 Operating-Point Diagnostic Rule Visual Cards (`apps/web/public/images/insights/`)
*Dipetakan 1-ke-1 ke seluruh 8 `id` diagnostik di `apps/web/src/features/insights/insightsEngine.ts`.*

| ID Aset | Target File Path | Rule ID (`insightsEngine.ts`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-INS-001` | `apps/web/public/images/insights/diag-shutdown.svg` | `diag-shutdown` (L35) | `EngineeringInsightsPage.tsx:181–225` (ilustrasi samping kartu diagnostik) |
| `W2-INS-002` | `apps/web/public/images/insights/diag-bep-optimal.svg` | `diag-bep-optimal` (L51) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-003` | `apps/web/public/images/insights/diag-part-load-swirl.svg` | `diag-part-load-swirl` (L62) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-004` | `apps/web/public/images/insights/diag-high-flow-off-bep.svg` | `diag-high-flow-off-bep` (L73) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-005` | `apps/web/public/images/insights/diag-loss-split.svg` | `diag-loss-split` (L87) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-006` | `apps/web/public/images/insights/diag-gate-constrained.svg` | `diag-gate-constrained` (L101) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-007` | `apps/web/public/images/insights/diag-grid-deficit.svg` | `diag-grid-deficit` (L115) | `EngineeringInsightsPage.tsx:181–225` |
| `W2-INS-008` | `apps/web/public/images/insights/diag-grid-reserve.svg` | `diag-grid-reserve` (L126) | `EngineeringInsightsPage.tsx:181–225` |

#### 18B. 5 FastAPI Sensitivity Sweep & Cross-Language Parity Visuals (`apps/web/public/images/insights/`)

| ID Aset | Target File Path | Deskripsi Teknis | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-INS-009` | `apps/web/public/images/insights/sweep-net-head-orifice-knee.svg` | Diagram anotasi sweep `netHeadM (25–120 m)` menyorot titik lutut orifis di `H = 81.7 m` tempat debit jenuh | `EngineeringInsightsPage.tsx:391–474` (preview edukatif sebelum/saat backend offline) |
| `W2-INS-010` | `apps/web/public/images/insights/sweep-flow-rate-bep-peak.svg` | Diagram anotasi sweep `requestedFlowRateM3s (10–75 m³/s)` menyorot puncak `Q_BEP = 58.0 m³/s` | `EngineeringInsightsPage.tsx:391–474` |
| `W2-INS-011` | `apps/web/public/images/insights/sweep-guide-vane-throttling.svg` | Diagram anotasi sweep `guideVaneOpeningPct (15–100%)` menampilkan kurva cekikan orifis vs daya | `EngineeringInsightsPage.tsx:391–474` |
| `W2-INS-012` | `apps/web/public/images/insights/sweep-load-dispatch-clamp.svg` | Diagram anotasi sweep `requestedLoadW (0–60 MW)` menampilkan titik transisi Reserve → Deficit & clamp 55 MW | `EngineeringInsightsPage.tsx:391–474` & `API_CONTRACT.md` §5.3 |
| `W2-INS-013` | `apps/web/public/images/insights/badge-rust-python-parity-verified.svg` | Lencana & skema verifikasi paritas deterministik Rust/WASM ↔ Python FastAPI (`maxRelError < 1e-5`) | `EngineeringInsightsPage.tsx:441–447` (`parityResult.passed`) |

#### 18C. 5 Analytical Engineering Characteristic Plots (`apps/web/public/images/charts/`)
*Dihitung langsung dari persamaan `SIMULATION_SPEC.md` §5 (SVG presisi tinggi, bukan dekorasi acak).*

| ID Aset | Target File Path | Deskripsi Plot Matematis | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-CHT-001` | `apps/web/public/images/charts/chart-francis-synthetic-hill-contour.svg` | Plot kontur iso-efisiensi 2D Hill Chart sintetis $(H \in [25, 120]\text{ m}, Q \in [5, 75]\text{ m}^3/\text{s}) \to \eta_t$ dengan titik Skenario A–E tertanam | `TechnicalLibraryPage.tsx:142–159` & `EngineeringInsightsPage.tsx` |
| `W2-CHT-002` | `apps/web/public/images/charts/chart-generator-loss-composition.svg` | Grafik efisiensi generator $\eta_g(L)$ vs rasio beban membedakan 40% rugi tetap inti/windage vs 60% rugi tembaga $I^2R$ (`SIMULATION_SPEC.md` §5.7) | `TechnicalLibraryPage.tsx` & `ComponentInspector.tsx` (`comp-stator-winding`) |
| `W2-CHT-003` | `apps/web/public/images/charts/chart-startup-speed-ramp-30s.svg` | Kurva akselerasi startup $n(t): 0 \to 250\text{ rpm}$ selama $30\text{ s}$ hingga titik sinkronisasi breaker | `ComponentInspector.tsx` (`comp-circuit-breaker`) & `GenerationSimulatorPage.tsx` (`startup` tooltip) |
| `W2-CHT-004` | `apps/web/public/images/charts/chart-turbine-selection-head-flow.svg` | Grafik log-log pemilihan turbin (Head vs Flow: Pelton, Francis, Kaplan, Bulb) dengan pin posisi DENRYU Unit-01 (`85 m, 60 m³/s`) | `TechnicalLibraryPage.tsx` & `ComponentInspector.tsx` (`comp-runner`) |
| `W2-CHT-005` | `apps/web/public/images/charts/chart-scenario-a-to-f-radar.svg` | Grafik komparasi multi-metrik (Output MW, Efisiensi %, Torsi, Margin Kavitasi, Reserve) untuk Skenario A–F | `EngineeringInsightsPage.tsx:313–388` (visual pendamping matriks tabel A–E) |

#### 18D. 4 Model Boundary & Limitation Visual Cards (`apps/web/public/images/library/`)
*Dipetakan 1-ke-1 ke `assumptionsAndLimitations` di `data/reference-data/glossary-and-refs.json:122–139`.*

| ID Aset | Target File Path | Item Asumsi (`glossary-and-refs.json`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-LIB-001` | `apps/web/public/images/library/assumption-synthetic-baseline.svg` | Synthetic Educational Plant Baseline (`denryu-hydro-unit-01`) | `TechnicalLibraryPage.tsx:190–203` |
| `W2-LIB-002` | `apps/web/public/images/library/assumption-c1-efficiency-curve.svg` | Smooth $C^1$ Efficiency Curves vs. OEM Hill Charts | `TechnicalLibraryPage.tsx:190–203` |
| `W2-LIB-003` | `apps/web/public/images/library/assumption-no-cfd-fea-moc.svg` | System-Level Steady/Quasi-Steady Model (No CFD, FEA, MOC) | `TechnicalLibraryPage.tsx:190–203` |
| `W2-LIB-004` | `apps/web/public/images/library/assumption-conceptual-3d-cad.svg` | Conceptual Modular 3D Geometry (`1 unit = 1 m`) | `TechnicalLibraryPage.tsx:190–203` |

#### 18E. 7 Primary Technical Standard & Textbook Emblem Cards (`apps/web/public/images/library/refs/`)
*Dipetakan 1-ke-1 ke seluruh 7 referensi di `data/reference-data/glossary-and-refs.json:154–218`.*

| ID Aset | Target File Path | Reference ID | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-REF-001` | `apps/web/public/images/library/refs/ref-iec-60041.svg` | `ref-iec-60041` (`IEC 60041`) | `TechnicalLibraryPage.tsx:228–246` (emblem standar tiap kartu referensi) |
| `W2-REF-002` | `apps/web/public/images/library/refs/ref-iec-60193.svg` | `ref-iec-60193` (`IEC 60193`) | `TechnicalLibraryPage.tsx:228–246` |
| `W2-REF-003` | `apps/web/public/images/library/refs/ref-usbr-20.svg` | `ref-usbr-20` (`USBR Monograph No. 20`) | `TechnicalLibraryPage.tsx:228–246` |
| `W2-REF-004` | `apps/web/public/images/library/refs/ref-usace-mech.svg` | `ref-usace-mech` (`USACE EM 1110-2-4205`) | `TechnicalLibraryPage.tsx:228–246` |
| `W2-REF-005` | `apps/web/public/images/library/refs/ref-ieee-c50-12.svg` | `ref-ieee-c50-12` (`IEEE Std C50.12`) | `TechnicalLibraryPage.tsx:228–246` |
| `W2-REF-006` | `apps/web/public/images/library/refs/ref-gulliver-arndt.svg` | `ref-gulliver-arndt` (`Gulliver & Arndt 1991`) | `TechnicalLibraryPage.tsx:228–246` |
| `W2-REF-007` | `apps/web/public/images/library/refs/ref-warnick.svg` | `ref-warnick` (`Warnick 1984`) | `TechnicalLibraryPage.tsx:228–246` |

---

### KATEGORI 19: Instrumen Ruang Kontrol (Live-Drivable Vector Dials) & Custom Engineering Cursors (`15 file`)

> **Celah yang Ditutup:** Memberikan visualisasi ruang kontrol PLTA autentik di `GenerationSimulatorPage.tsx` (seluruh SVG dial memiliki layer terpisah `<g id="needle">` / `<g id="fill-bar">` yang dapat dirotasi/diskalakan langsung dengan CSS transform berbasis `SimulationOutput`) serta kursor interaksi presisi untuk viewport 3D.

#### 19A. 8 Live-Drivable Engineering Control-Room Gauge SVGs (`apps/web/public/images/gauges/`)

| ID Aset | Target File Path | Skala & Zona Kalibrasi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-GAU-001` | `apps/web/public/images/gauges/gauge-synchroscope-50hz.svg` | Fasa `−180° .. 0° (SYNC) .. +180°`, penanda `SLOW / FAST` | `GenerationSimulatorPage.tsx:90–151` (aktif menonjol saat kondisi `startup` / transisi sinkronisasi) |
| `W2-GAU-002` | `apps/web/public/images/gauges/gauge-tachometer-rpm.svg` | `0–350 rpm`, pita hijau terkunci di `250 rpm` (50 Hz), pita merah `> 300 rpm` | `GenerationSimulatorPage.tsx:132–140` (kartu KPI `Torque & Speed`) |
| `W2-GAU-003` | `apps/web/public/images/gauges/gauge-wicket-gate-protractor.svg` | Busur sektor `0–100%`, penanda nominal Scenario A `82%` | `ControlDeck.tsx:194–204` (pendamping slider `Guide Vane Opening`) |
| `W2-GAU-004` | `apps/web/public/images/gauges/gauge-megawatt-dispatch.svg` | `0–60 MW`, mark nominal `44.55 MW`, zona merah batas atas `55 MW` | `GenerationSimulatorPage.tsx:112–130` (kartu KPI `Elec. Generated` / `Grid Delivered`) |
| `W2-GAU-005` | `apps/web/public/images/gauges/gauge-hydraulic-piezometer.svg` | Kolom piezometer vertikal `0–130 m`, mark rated `85 m`, warning low-head `< 25 m` | `ControlDeck.tsx:170–180` & `GenerationSimulatorPage.tsx:92–100` |
| `W2-GAU-006` | `apps/web/public/images/gauges/gauge-shaft-torque-mnm.svg` | `0–2.5 MN·m`, mark nominal `1.75 MN·m`, zona beban tinggi `> 2.2 MN·m` | `GenerationSimulatorPage.tsx:132–140` (visualisasi `turbineTorqueNm`) |
| `W2-GAU-007` | `apps/web/public/images/gauges/gauge-cavitation-thoma-margin.svg` | Busur rasio `Q/Q_BEP`: Merah `< 45%` (Cavitation) → Amber → Hijau `85–110%` (BEP) → Amber `> 110%` | `GenerationSimulatorPage.tsx:102–110` & `EngineeringInsightsPage.tsx` |
| `W2-GAU-008` | `apps/web/public/images/gauges/gauge-overall-efficiency-arc.svg` | Busur semi-lingkaran `0–100%` menandai $\eta_\text{overall} = \eta_t \cdot \eta_g$ (nominal `89.08%`) | `GenerationSimulatorPage.tsx:122–130` & `EngineeringInsightsPage.tsx:235` |

#### 19B. 7 Custom Engineering Viewport Cursors (`.svg` `32×32` dalam `apps/web/public/icons/cursors/`)

| ID Aset | Target File Path | Hotspot & Fungsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-CUR-001` | `apps/web/public/icons/cursors/cursor-orbit-3d.svg` | `(16, 16)` Kursor bola orbit saat melayang di atas kanvas 3D | `PlantScene.tsx` (CSS cursor container WebGL idle) |
| `W2-CUR-002` | `apps/web/public/icons/cursors/cursor-orbit-grabbing.svg` | `(16, 16)` Kursor genggaman aktif saat mendrag kamera 3D | `PlantScene.tsx` (saat pointer-down orbit) |
| `W2-CUR-003` | `apps/web/public/icons/cursors/cursor-pan-crosshair.svg` | `(16, 16)` Kursor 4 arah teknik saat `Shift+Drag` pan | `PlantScene.tsx` (mode pan) |
| `W2-CUR-004` | `apps/web/public/icons/cursors/cursor-inspect-reticle.svg` | `(16, 16)` Reticle bidik presisi saat hover komponen 3D yang bisa diklik | `ComponentGroup.tsx` (`onPointerOver` hover feedback) |
| `W2-CUR-005` | `apps/web/public/icons/cursors/cursor-section-slice.svg` | `(8, 8)` Kursor pisau potong teknis saat mode `Section Cut` aktif | `PlantScene.tsx` (`sectionCut.enabled`) |
| `W2-CUR-006` | `apps/web/public/icons/cursors/cursor-zoom-lens.svg` | `(14, 14)` Kursor lensa pembesar saat mode `Blade Close-Up` | `PlantScene.tsx` (`runnerMode === 'blade_inspection'`) |
| `W2-CUR-007` | `apps/web/public/icons/cursors/cursor-not-allowed-locked.svg` | `(16, 16)` Kursor terkunci halus saat kontrol simulator menunggu WASM ready | `ControlDeck.tsx:93` (`readinessDisabled`) |

---

### KATEGORI 20: Offline Math Typography (`20` Self-Hosted KaTeX Fonts), Stylesheets & Resilient UI States (`28 file`)

> **Celah yang Ditutup:** Gelombang 1 sudah menyediakan 10 font UI (`Space Grotesk`, `Inter`, `JetBrains Mono`), tetapi **`KaTeXFormula.tsx` masih bergantung pada 20 font matematika `KaTeX_*.woff2`** agar persamaan LaTeX di `EnergyJourneyPage.tsx:163` dan `TechnicalLibraryPage.tsx:152` tampil tajam 100% offline/air-gapped. Ditambah 6 ilustrasi kondisi error/pemulihan (`WASM fault`, `WebGL context lost`, `ErrorBoundary`, `404`) dan panduan pintasan keyboard.

#### 20A. 20 Self-Hosted KaTeX Math Fonts (`.woff2`, `SIL OFL 1.1`, dalam `apps/web/public/fonts/katex/`)
*Dipasang melalui stylesheet lokal `katex-denryu-dark-lab.css` untuk `apps/web/src/components/ui/KaTeXFormula.tsx`.*

| Range ID Aset | Target File Path (`apps/web/public/fonts/katex/...`) | Kegunaan Matematika | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-FNT-001` – `W2-FNT-004` | `KaTeX_Main-Regular.woff2`, `KaTeX_Main-Bold.woff2`, `KaTeX_Main-Italic.woff2`, `KaTeX_Main-BoldItalic.woff2` | Angka, operator, unit SI, dan huruf tegak rumus | `KaTeXFormula.tsx` (`EnergyJourneyPage.tsx:163`, `TechnicalLibraryPage.tsx:152`) |
| `W2-FNT-005` – `W2-FNT-006` | `KaTeX_Math-Italic.woff2`, `KaTeX_Math-BoldItalic.woff2` | Variabel fisika miring ($\rho, g, Q, H, \eta_t, \eta_g, \omega$) | `KaTeXFormula.tsx` |
| `W2-FNT-007` – `W2-FNT-010` | `KaTeX_Size1-Regular.woff2`, `KaTeX_Size2-Regular.woff2`, `KaTeX_Size3-Regular.woff2`, `KaTeX_Size4-Regular.woff2` | Tanda kurung besar & akar kuadrat pada persamaan orifis $\sqrt{\max(H,0)/H_\text{rated}}$ | `KaTeXFormula.tsx` (`eq-gate-flow`, `eq-mechanical-power`) |
| `W2-FNT-011` | `KaTeX_AMS-Regular.woff2` | Simbol AMS ($\ge, \le, \approx, \mathbb{R}$) | `KaTeXFormula.tsx` |
| `W2-FNT-012` – `W2-FNT-014` | `KaTeX_SansSerif-Regular.woff2`, `KaTeX_SansSerif-Bold.woff2`, `KaTeX_SansSerif-Italic.woff2` | Subskrip teks sans-serif (`\text{avail}`, `\text{actual}`, `\text{delivered}`) | `KaTeXFormula.tsx` |
| `W2-FNT-015` – `W2-FNT-016` | `KaTeX_Caligraphic-Regular.woff2`, `KaTeX_Caligraphic-Bold.woff2` | Simbol kaligrafi energi/operator | `KaTeXFormula.tsx` |
| `W2-FNT-017` – `W2-FNT-018` | `KaTeX_Fraktur-Regular.woff2`, `KaTeX_Fraktur-Bold.woff2` | Simbol Fraktur lengkap standar KaTeX | `KaTeXFormula.tsx` |
| `W2-FNT-019` – `W2-FNT-020` | `KaTeX_Script-Regular.woff2`, `KaTeX_Typewriter-Regular.woff2` | Simbol skrip & monospaced di rumus | `KaTeXFormula.tsx` |

#### 20B. 2 Standalone Offline Stylesheet Assets (`apps/web/public/styles/`)

| ID Aset | Target File Path | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-CSS-001` | `apps/web/public/styles/katex-denryu-dark-lab.css` | Stylesheet KaTeX bertema gelap lab DENRYU mengarah ke `/fonts/katex/*.woff2` (100% bebas CDN) | `apps/web/index.html` / `apps/web/src/styles/tokens.css` |
| `W2-CSS-002` | `apps/web/public/styles/denryu-print-report.css` | Stylesheet `@media print` profesional putih-hitam untuk mencetak hasil `TechnicalLibrary`, `Insights`, & `Inspector` di ruang kelas | `apps/web/index.html` (`<link media="print">`) |

#### 20C. 6 Resilient Error, Fault Recovery & Onboarding Visuals (`apps/web/public/images/ui/`)
*(Melengkapi 5 grafik state Gelombang 1)*

| ID Aset | Target File Path | Deskripsi Visual | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-UI-001` | `apps/web/public/images/ui/state-wasm-init-fault.svg` | Ilustrasi modul chip Rust/WASM terputus + indikator diagnostik | `GenerationSimulatorPage.tsx:70–74` (`workerStatus === 'error'`) |
| `W2-UI-002` | `apps/web/public/images/ui/state-webgl-context-lost.svg` | Ilustrasi transisi GPU WebGL → Skema 2D interaktif dengan aman | `WebGLBoundary.tsx:55–68` (`webglContextLost` / `!webglSupported`) |
| `W2-UI-003` | `apps/web/public/images/ui/state-module-error-boundary.svg` | Ilustrasi breaker pengaman trip & tombol reset modul terisolasi | `ErrorBoundary.tsx:28–39` (fallback boundary tingkat rute) |
| `W2-UI-004` | `apps/web/public/images/ui/state-unknown-component-404.svg` | Ilustrasi skematik komponen tidak ditemukan (`?component=invalid` / rute 404) dengan tautan balik ke 36 komponen | `App.tsx` (rute fallback) & `PlantAnatomyPage.tsx` (`PRD.md` §4.1) |
| `W2-UI-005` | `apps/web/public/images/ui/overlay-keyboard-shortcuts-map.svg` | Kartu panduan visual pintasan keyboard (`R`, `←`/`→`, `Tab`, `Enter`, `Space`, `Shift+Drag`) | Modal bantuan pintasan di `AppShell.tsx` / `PlantAnatomyPage.tsx` |
| `W2-UI-006` | `apps/web/public/images/ui/overlay-3d-navigation-gesture-guide.svg` | Infografis gestur mouse & sentuh (1-jari orbit, 2-jari pan/pinch, tap inspeksi) untuk kios/tablet | `OverviewPage.tsx:90–93` & kios museum |

---

### KATEGORI 21: Ekspansi Ikon UI Mikro, Navigasi, Inspector Tabs, Toolbar & Chart Headers (`48 file`)

> **Celah yang Ditutup:** Gelombang 1 menghasilkan 92 ikon domain (subsystems, components, stages, runner modes, relations, warnings, conditions, cameras). Gelombang 2 menggantikan ketergantungan ikon generik UI dengan **48 ikon mikro engineering seragam** (`24×24`, `stroke-width: 1.75`, `currentColor`) untuk seluruh navigasi, tab, toolbar, simulator, analitik, dan kontrol global.

| Kelompok | Range ID Aset | Direktori & Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **21A. 6 Route Navigation Icons** | `W2-ICO-001` – `W2-ICO-006` | `apps/web/public/icons/nav/`: `icon-nav-overview.svg`, `icon-nav-anatomy.svg`, `icon-nav-journey.svg`, `icon-nav-simulator.svg`, `icon-nav-insights.svg`, `icon-nav-library.svg` | `apps/web/src/app/AppShell.tsx:16–23` (`NAV_ITEMS` desktop & mobile drawer) |
| **21B. 7 Component Inspector Tab Icons** | `W2-ICO-007` – `W2-ICO-013` | `apps/web/public/icons/tabs/`: `icon-tab-overview.svg`, `icon-tab-principle.svg`, `icon-tab-construction.svg`, `icon-tab-operation.svg`, `icon-tab-relations.svg`, `icon-tab-parameters.svg`, `icon-tab-maintenance.svg` | `apps/web/src/features/plant-anatomy/ComponentInspector.tsx:23–31` (`TABS`) |
| **21C. 14 Anatomy Toolbar & Hierarchy Tree Icons** | `W2-ICO-014` – `W2-ICO-027` | `apps/web/public/icons/toolbar/`: `icon-tool-explode.svg`, `icon-tool-section-cut.svg`, `icon-tool-axis-x.svg`, `icon-tool-axis-y.svg`, `icon-tool-axis-z.svg`, `icon-tool-isolate.svg`, `icon-tool-show-all.svg`, `icon-tool-labels-on.svg`, `icon-tool-labels-off.svg`, `icon-tool-reset-view.svg`, `icon-tool-recenter-camera.svg`, `icon-tool-visible-eye.svg`, `icon-tool-hidden-eye.svg`, `icon-tool-focus-target.svg` | `AnatomyToolbar.tsx:38–140`, `EnergyJourneyPage.tsx:94–97`, `HierarchyTree.tsx:95–165` |
| **21D. 9 Simulator & Transport Icons** | `W2-ICO-028` – `W2-ICO-036` | `apps/web/public/icons/simulator/`: `icon-sim-play.svg`, `icon-sim-pause.svg`, `icon-sim-step-forward.svg`, `icon-sim-replay.svg`, `icon-sim-reset.svg`, `icon-sim-curve-mode.svg`, `icon-sim-fixed-mode.svg`, `icon-sim-wasm-ready.svg`, `icon-sim-api-parity.svg` | `ControlDeck.tsx:112–140,250–270`, `EnergyJourneyPage.tsx:263–304`, `GenerationSimulatorPage.tsx:53` |
| **21E. 8 Insights Category & Recharts Header Icons** | `W2-ICO-037` – `W2-ICO-044` | `apps/web/public/icons/analytics/`: `icon-cat-efficiency.svg`, `icon-cat-losses.svg`, `icon-cat-hydraulics.svg`, `icon-cat-dispatch.svg`, `icon-chart-power-cascade.svg`, `icon-chart-efficiency-curve.svg`, `icon-chart-load-balance.svg`, `icon-chart-dispatch-timeline.svg` | `EngineeringInsightsPage.tsx:196–208` (`item.category`), `SimulationCharts.tsx:69,94,139,172` |
| **21F. 4 Global Utility, Audio & Export Icons** | `W2-ICO-045` – `W2-ICO-048` | `apps/web/public/icons/ui/`: `icon-ui-reduced-motion.svg`, `icon-ui-audio-on.svg`, `icon-ui-audio-mute.svg`, `icon-ui-export-snapshot.svg` | `AppShell.tsx:72–85`, kontrol audio global & tombol ekspor laporan |

---

### KATEGORI 22: Lokalisasi Bahasa Indonesia & Paket Aksesibilitas WCAG 2.1 AA (`48 file`)

> **Celah yang Ditutup:** Gelombang 1 baru memiliki narasi voiceover Bahasa Inggris (`audio/voiceover/en/`) tanpa teks tertutup (WebVTT captions) yang menjadi syarat wajib **WCAG 2.1 AA (`NFR-A11Y-001`)**. Gelombang 2 menambahkan **narasi Bahasa Indonesia penuh (9 tahap + 6 subsistem)**, **18 file subtitle `.vtt` bilingual (EN + ID)**, **6 pengantar audio subsistem EN**, **paket cetak poster/LKM Bahasa Indonesia**, logo versi latar putih, dan **3 lembar audit aksesibilitas**.

#### 22A. 9 Narasi Voiceover Bahasa Indonesia (`apps/web/public/audio/voiceover/id/`)
*Format: MP3 128 kbps 44.1 kHz Mono, `-16 LUFS`, durasi selaras `defaultDwellSeconds` tiap tahap `data/energy-journey/stages.json`.*

| Range ID Aset | Daftar 9 File (`apps/web/public/audio/voiceover/id/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W2-LOCA-001` – `W2-LOCA-009` | `vo-stage-01-water-storage.mp3`, `vo-stage-02-water-intake.mp3`, `vo-stage-03-water-conveyance.mp3`, `vo-stage-04-turbine-conversion.mp3`, `vo-stage-05-mechanical-transmission.mp3`, `vo-stage-06-electrical-generation.mp3`, `vo-stage-07-voltage-transformation.mp3`, `vo-stage-08-power-transmission.mp3`, `vo-stage-09-water-discharge.mp3` | `EnergyJourneyPage.tsx` (pemutar narasi Bahasa Indonesia sinkron `currentStageId`) |

#### 22B. 18 WebVTT Closed Captions / Subtitles Bilingual (`apps/web/public/audio/captions/{en,id}/`)
*Format: W3C WebVTT (`.vtt`) dengan timestamp presisi milidetik — memenuhi persyaratan aksesibilitas tunarungu WCAG 2.1 AA.*

| Range ID Aset | Daftar 18 File | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W2-VTT-001` – `W2-VTT-009` | `apps/web/public/audio/captions/en/stage-01-water-storage.vtt` … `stage-09-water-discharge.vtt` (`9 file`) | `EnergyJourneyPage.tsx` (`<track kind="captions" srclang="en">`) |
| `W2-VTT-010` – `W2-VTT-018` | `apps/web/public/audio/captions/id/stage-01-water-storage.vtt` … `stage-09-water-discharge.vtt` (`9 file`) | `EnergyJourneyPage.tsx` (`<track kind="captions" srclang="id">`) |

#### 22C. 12 Bilingual Subsystem Audio Introductions (`apps/web/public/audio/voiceover/{en,id}/`)
*Format: MP3 128 kbps Mono (~12–18 detik per subsistem) menjelaskan peran tiap subsistem A–F saat pengguna masuk ke subsistem tersebut.*

| Range ID Aset | Daftar 12 File | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W2-SUBV-001` – `W2-SUBV-006` | `apps/web/public/audio/voiceover/en/`: `vo-sub-reservoir-dam.mp3`, `vo-sub-water-conveyance.mp3`, `vo-sub-turbine.mp3`, `vo-sub-generator.mp3`, `vo-sub-electrical-transmission.mp3`, `vo-sub-discharge.mp3` | `OverviewPage.tsx:212–249` & `PlantAnatomyPage.tsx` (tur audio subsistem EN) |
| `W2-SUBV-007` – `W2-SUBV-012` | `apps/web/public/audio/voiceover/id/`: `vo-sub-reservoir-dam.mp3`, `vo-sub-water-conveyance.mp3`, `vo-sub-turbine.mp3`, `vo-sub-generator.mp3`, `vo-sub-electrical-transmission.mp3`, `vo-sub-discharge.mp3` | `OverviewPage.tsx:212–249` & `PlantAnatomyPage.tsx` (tur audio subsistem ID) |

#### 22D. 6 Localized Indonesian Print Media & Light-Theme Brand Assets

| ID Aset | Target File Path | Spesifikasi | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| `W2-IDM-001` | `docs/media/id/poster-anatomi-plta-denryu-a1.pdf` | Poster cetak A1 (`594×841 mm`) Bahasa Indonesia lengkap 36 komponen & 6 subsistem | Poster laboratorium teknik & pameran edukasi Indonesia |
| `W2-IDM-002` | `docs/media/id/poster-anatomi-plta-denryu-a1.png` | Pratinjau PNG resolusi tinggi (`300 DPI`) poster A1 Bahasa Indonesia | Pratinjau dokumentasi & katalog edukasi |
| `W2-IDM-003` | `docs/media/id/poster-turbin-francis-a2.pdf` | Poster A2 (`420×594 mm`) Deep-Dive Turbin Francis 15-Sudu Bahasa Indonesia | Dinding lab konversi energi / SMK / universitas |
| `W2-IDM-004` | `docs/media/id/lembar-kerja-praktikum-skenario-a-f.pdf` | Lembar Kerja Mahasiswa (LKM) A4 Bahasa Indonesia untuk praktikum Skenario A–F | Modul praktikum kuliah Teknik Mesin / Elektro / Energi Terbarukan |
| `W2-IDM-005` | `apps/web/public/images/brand/denryu-logo-horizontal-light.svg` | Logo horizontal DENRYU tinta gelap khusus latar putih/terang (Gelombang 1 hanya punya `dark` & `monochrome`) | Header cetak PDF, `denryu-print-report.css`, presentasi latar terang |
| `W2-IDM-006` | `apps/web/public/images/brand/denryu-favicon-badge-50hz.svg` | Stempel/emblem kompak `DENRYU · 50 MW · 50 Hz` untuk sudut dokumen & laporan | Header laporan ekspor & sampul slide |

#### 22E. 3 Accessibility & Color-Contrast Reference Sheets (`apps/web/public/images/accessibility/`)

| ID Aset | Target File Path | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-A11-001` | `apps/web/public/images/accessibility/palette-wcag-contrast-matrix.svg` | Matriks verifikasi rasio kontras WCAG AA/AAA seluruh pasangan token `DESIGN.md` | `TechnicalLibraryPage.tsx` & dokumentasi desain aksesibilitas |
| `W2-A11-002` | `apps/web/public/images/accessibility/palette-colorblind-okabe-ito-map.svg` | Peta palet aman buta warna (Okabe-Ito) untuk 4 aliran energi (Hidrolik, Mekanik, Elektrik, Rugi) | `SimulationCharts.tsx` & `EngineeringInsightsPage.tsx` (panduan legenda warna) |
| `W2-A11-003` | `apps/web/public/images/accessibility/guide-screenreader-landmarks.svg` | Diagram visual urutan fokus keyboard & ARIA landmark seluruh 6 rute DENRYU | Dokumentasi QA aksesibilitas (`TEST_PLAN.md`) |

---

### KATEGORI 23: Ekspansi Audio Fisika 60 Hz, Spatial Beds & 12 Mechanical/Hydraulic/UI Transition SFX (`16 file`)

> **Celah yang Ditutup:** `SIMULATION_SPEC.md` §3 secara eksplisit mendukung frekuensi grid **50 Hz atau 60 Hz**, tetapi Gelombang 1 baru memiliki dengung generator `50 Hz`. Gelombang 2 menambahkan varian akustik **60 Hz (120 Hz hum)**, ruang istirahat saat `shutdown`, serta **12 efek transisi mekanis/hidrolis dan umpan balik mikro UI** (`Opus 48 kHz .ogg`, bebas klik/loop mulus).

#### 23A. 4 Ambient Audio Variants & Spatial Beds (`.ogg` Opus 48 kHz dalam `apps/web/public/audio/ambient/`)

| ID Aset | Target File Path | Deskripsi Akustik | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-AUD-001` | `apps/web/public/audio/ambient/ambient-generator-60hz-hum.ogg` | Dengung elektromagnetik sinkron `120 Hz + 240 Hz` khusus konfigurasi `gridFrequencyHz = 60` (`SIMULATION_SPEC.md` §3) | Audio engine `GenerationSimulatorPage` / `SubDGenerator` saat `60 Hz` |
| `W2-AUD-002` | `apps/web/public/audio/ambient/ambient-transformer-120hz-hum.ogg` | Dengung magnetostriksi inti besi `120 Hz` untuk trafo GSU pada grid `60 Hz` | Audio engine `SubEElectrical` (`comp-step-up-transformer`) saat `60 Hz` |
| `W2-AUD-003` | `apps/web/public/audio/ambient/ambient-powerhouse-hall-idle.ogg` | Gema ruang turbin senyap + ventilasi lembut saat unit berada di kondisi `shutdown` / standby | `GenerationSimulatorPage.tsx` (`operatingCondition === 'shutdown'`) |
| `W2-AUD-004` | `apps/web/public/audio/ambient/ambient-control-room-hvac.ogg` | Latar ruangan laboratorium kontrol sangat lembut (`-34 LUFS`) opsional untuk halaman baca/analitik | `EngineeringInsightsPage.tsx` & `TechnicalLibraryPage.tsx` (opsional mute default) |

#### 23B. 12 Mechanical, Hydraulic & UI Transition SFX (`.ogg` Opus 48 kHz dalam `apps/web/public/audio/sfx/`)

| ID Aset | Target File Path | Durasi & Karakter | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-SFX-001` | `apps/web/public/audio/sfx/sfx-miv-open-close.ogg` | `2.8 s` Suara aktuator hidrolik berat putaran katup bola utama 90° | `SubCTurbine.tsx` (saat inspeksi/transisi `comp-main-inlet-valve`) |
| `W2-SFX-002` | `apps/web/public/audio/sfx/sfx-intake-gate-drop.ogg` | `2.2 s` Bunyi gerbang baja berat & rantai hoist menutup pintu darurat intake | `SubAReservoirDam.tsx` (`comp-intake-gate` / emergency stop) |
| `W2-SFX-003` | `apps/web/public/audio/sfx/sfx-surge-tank-oscillation.ogg` | `3.5 s` Alunan kolom massa air berfrekuensi rendah meredam gelombang tekanan | `SubBConveyance.tsx` (transien perubahan cepat `guideVaneOpeningPct`) |
| `W2-SFX-004` | `apps/web/public/audio/sfx/sfx-oil-lift-pump.ogg` | `2.4 s` Desing pompa pengangkat oli bantalan aksial sesaat sebelum startup | `GenerationSimulatorPage.tsx` (transisi masuk kondisi `startup`) |
| `W2-SFX-005` | `apps/web/public/audio/sfx/sfx-crane-hoist-bell.ogg` | `1.8 s` Bel peringatan halus + gerakan troli bridge crane di hall powerhouse | `Powerhouse.tsx` (`env-overhead-bridge-crane` saat mode pemeliharaan) |
| `W2-SFX-006` | `apps/web/public/audio/sfx/sfx-turbine-shutdown-coast.ogg` | `4.5 s` Penurunan nada harmonik mulus `250 → 0 rpm` (kebalikan `sfx-turbine-startup-ramp.ogg` Gelombang 1) | `ControlDeck.tsx:280–293` (saat memilih `operatingCondition = 'shutdown'`) |
| `W2-SFX-007` | `apps/web/public/audio/sfx/sfx-load-deficit-alarm.ogg` | `0.9 s` Pulse nada peringatan terkontrol (non-menusuk) untuk defisit daya grid | `GenerationSimulatorPage.tsx:154–190` (saat `GRID_LOAD_DEFICIT` terpicu) |
| `W2-SFX-008` | `apps/web/public/audio/sfx/sfx-power-ceiling-limiter.ogg` | `0.6 s` Indikator akustik pembatasan daya nameplate `55 MW` | `GenerationSimulatorPage.tsx` (saat `POWER_CEILING_CLAMPED` terpicu) |
| `W2-SFX-009` | `apps/web/public/audio/sfx/sfx-ui-preset-load.ogg` | `0.35 s` Chime lembut konfirmasi muat Skenario A–F | `ControlDeck.tsx:148–164` (`applyScenario`) |
| `W2-SFX-010` | `apps/web/public/audio/sfx/sfx-ui-slider-tick.ogg` | `0.02 s` Klik micro-detent halus saat menggeser parameter Head/Flow/Gate | `ControlDeck.tsx:53–62` (`ParameterSliderInput`) |
| `W2-SFX-011` | `apps/web/public/audio/sfx/sfx-ui-tab-switch.ogg` | `0.08 s` Klik halus perpindahan 7 tab pada panel Component Inspector | `ComponentInspector.tsx:83` (`TabList onChange`) |
| `W2-SFX-012` | `apps/web/public/audio/sfx/sfx-ui-export-snap.ogg` | `0.25 s` Bunyi shutter konfirmasi saat ekspor screenshot/laporan PDF | Tombol ekspor snapshot di `PlantAnatomyPage` / `EngineeringInsightsPage` |

---

### KATEGORI 24: Paket Kurikulum Edukasi, 36 Flashcards Komponen & 10 Kuis Diagnostik Visual (`60 file`)

> **Celah yang Ditutup:** Melayani **Persona P4 (Dosen, Guru & Pendidik Teknik)** secara menyeluruh dengan materi ajar siap tampil di proyektor, 36 kartu ringkas cetak untuk praktikum identifikasi komponen, serta 10 kartu kuis pemecahan masalah berbasis skenario DENRYU.

#### 24A. 12 Widescreen Lecture Slides (`16:9` `1920×1080` `.svg` + 1 Compiled `.pdf` Deck = `13 file` dalam `docs/media/curriculum/slides/`)

| ID Aset | Target File Path | Topik Materi Kuliah | Lokasi Penggunaan |
| --- | --- | --- | --- |
| `W2-SLD-001` | `docs/media/curriculum/slides/slide-01-title-denryu-hydro.svg` | Sampul Kuliah: Anatomi & Sistem Energi PLTA Konvensional (50 MW Unit-01) | Pengajaran kelas / seminar / workshop |
| `W2-SLD-002` | `docs/media/curriculum/slides/slide-02-hydro-potential-head.svg` | Energi Potensial Air, Gross vs Net Head ($H = 85\text{ m}$), & Persamaan $P_h = \rho g Q H$ | Pengajaran Stage 01 & `TechnicalLibrary` |
| `W2-SLD-003` | `docs/media/curriculum/slides/slide-03-dam-intake-trashrack.svg` | Bendungan Gravitasi, Spillway, Trash Rack, Bellmouth Intake & Pintu Darurat | Pengajaran Subsistem A |
| `W2-SLD-004` | `docs/media/curriculum/slides/slide-04-water-hammer-surge-tank.svg` | Penyaluran Bertekanan, Fenomena Water Hammer & Fungsi Surge Tank | Pengajaran Subsistem B |
| `W2-SLD-005` | `docs/media/curriculum/slides/slide-05-spiral-casing-stay-wicket-vanes.svg` | Volute Rumah Keong, Stay Vanes & Pengaturan Debit 20 Wicket Gates | Pengajaran Subsistem C (Bagian 1) |
| `W2-SLD-006` | `docs/media/curriculum/slides/slide-06-francis-runner-double-curvature.svg` | Runner Francis 15-Sudu Lengkung Ganda, Segitiga Kecepatan Euler & Perbandingan Pelton/Kaplan | Pengajaran Subsistem C (Bagian 2) |
| `W2-SLD-007` | `docs/media/curriculum/slides/slide-07-draft-tube-cavitation-vortex.svg` | Pemulihan Tekanan Draft Tube, Kavitasi ($\sigma$ Thoma) & Vortex Rope Beban Rendah | Pengajaran Subsistem C & F |
| `W2-SLD-008` | `docs/media/curriculum/slides/slide-08-shaft-thrust-bearing-torque.svg` | Poros Utama, Torsi $1.75\text{ MN}\cdot\text{m}$, & Bantalan Aksial Kingsbury Tilting-Pad | Pengajaran Stage 05 |
| `W2-SLD-009` | `docs/media/curriculum/slides/slide-09-synchronous-24pole-generator.svg` | Generator Sinkron 24-Kutub ($n_s = 120f/N_p = 250\text{ rpm}$), Eksitasi AVR & Pendinginan | Pengajaran Subsistem D |
| `W2-SLD-010` | `docs/media/curriculum/slides/slide-10-step-up-transformer-i2r-loss.svg` | Transformator Penaik Tegangan `11 → 132 kV`, Reduksi Rugi $I^2R$ $144\times$, & Gardu Induk | Pengajaran Subsistem E |
| `W2-SLD-011` | `docs/media/curriculum/slides/slide-11-efficiency-curves-scenarios-a-f.svg` | Kurva Efisiensi Francis, Batas Kapasitas Orifis, & Analisis Skenario A–F | Pengajaran `Simulator` & `Insights` |
| `W2-SLD-012` | `docs/media/curriculum/slides/slide-12-lab-assignment-and-references.svg` | Tugas Praktikum Mandiri DENRYU & Daftar Standar IEC / USBR / IEEE | Penutup kuliah & tautan ke `TechnicalLibraryPage` |
| `W2-SLD-013` | `docs/media/curriculum/slides/denryu-hydropower-lecture-deck-12slides.pdf` | Deck lengkap 12 slide terkompilasi dalam 1 file PDF siap presentasi | Unduhan materi dosen (`docs/media/` & `README.md`) |

#### 24B. 36 Printable Component Engineering Flashcards + 1 Compiled A4 Sheet PDF (`37 file` dalam `docs/media/curriculum/flashcards/`)
*Format: 36 kartu SVG individual (`105×148 mm` ukuran A6, memuat ID kanonik, kode subsistem, lokasi, prinsip kerja, parameter baseline, dan mode kegagalan utama) + 1 kompilasi lembar potong A4 (4 kartu per halaman = 9 halaman).*

| Range ID Aset | Pola & Daftar File (`docs/media/curriculum/flashcards/...`) | Lokasi Penggunaan |
| --- | --- | --- |
| `W2-FLC-001` – `W2-FLC-006` | Subsistem A: `card-comp-reservoir.svg` … `card-comp-intake-gate.svg` (`6 file`) | Belajar mandiri / praktikum identifikasi komponen |
| `W2-FLC-007` – `W2-FLC-010` | Subsistem B: `card-comp-headrace.svg` … `card-comp-penstock.svg` (`4 file`) | Belajar mandiri / praktikum |
| `W2-FLC-011` – `W2-FLC-017` | Subsistem C: `card-comp-main-inlet-valve.svg` … `card-comp-draft-tube.svg` (`7 file`) | Belajar mandiri / praktikum |
| `W2-FLC-018` – `W2-FLC-026` | Subsistem D: `card-comp-main-shaft.svg` … `card-comp-cooling-system.svg` (`9 file`) | Belajar mandiri / praktikum |
| `W2-FLC-027` – `W2-FLC-033` | Subsistem E: `card-comp-generator-terminal.svg` … `card-comp-electrical-grid.svg` (`7 file`) | Belajar mandiri / praktikum |
| `W2-FLC-034` – `W2-FLC-036` | Subsistem F: `card-comp-draft-tube-outlet.svg`, `card-comp-tailrace.svg`, `card-comp-downstream-channel.svg` (`3 file`) | Belajar mandiri / praktikum |
| `W2-FLC-037` | `denryu-36-component-flashcards-a4.pdf` (kompilasi siap cetak 9 halaman A4 dengan tanda potong) | Unduhan paket edukasi kelas & museum |

#### 24C. 10 Visual Engineering Diagnostic Quiz Cards (`.svg` dalam `docs/media/curriculum/quiz/`)

| ID Aset | Target File Path | Pertanyaan Teknik & Konsep Diuji | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| `W2-QIZ-001` | `docs/media/curriculum/quiz/quiz-01-why-15-blades-20-vanes.svg` | Mengapa jumlah sudu runner (15) dan wicket gate (20) tidak boleh sama? (Resonansi RSI) | `TechnicalLibraryPage.tsx` (bagian latihan mandiri) & slide kuliah |
| `W2-QIZ-002` | `docs/media/curriculum/quiz/quiz-02-head-drop-55m-effect.svg` | Mengapa penurunan head `85 → 55 m` (Skenario C) menurunkan daya secara super-linier? | Modul evaluasi `Simulator` |
| `W2-QIZ-003` | `docs/media/curriculum/quiz/quiz-03-why-rpm-stays-250.svg` | Saat beban berubah dari `25 → 45 MW`, mengapa RPM tetap `250 rpm` sedangkan torsi naik? | Modul evaluasi `Stage 06` & `Simulator` |
| `W2-QIZ-004` | `docs/media/curriculum/quiz/quiz-04-step-up-11kv-to-132kv.svg` | Berapa faktor penurunan rugi tembaga $I^2R$ saat menaikkan tegangan `11 → 132 kV`? ($144\times$) | Modul evaluasi `Stage 07` |
| `W2-QIZ-005` | `docs/media/curriculum/quiz/quiz-05-part-load-vortex-rope.svg` | Identifikasi risiko utama operasi Francis di bawah `45%` debit BEP | Modul evaluasi `Insights` (`diag-part-load-swirl`) |
| `W2-QIZ-006` | `docs/media/curriculum/quiz/quiz-06-surge-tank-water-hammer.svg` | Apa peran surge tank saat wicket gate menutup cepat karena trip beban? | Modul evaluasi `Subsistem B` |
| `W2-QIZ-007` | `docs/media/curriculum/quiz/quiz-07-draft-tube-suction-recovery.svg` | Mengapa mulut outlet draft tube harus selalu terendam di bawah muka air tailrace? | Modul evaluasi `Subsistem C/F` |
| `W2-QIZ-008` | `docs/media/curriculum/quiz/quiz-08-fixed-vs-operating-curve.svg` | Bandingkan Skenario F (Fixed Manual) vs Skenario B (Operating Curve) pada debit parsial | Modul evaluasi `ControlDeck` |
| `W2-QIZ-009` | `docs/media/curriculum/quiz/quiz-09-francis-vs-pelton-kaplan.svg` | Pilih tipe turbin tepat untuk `H = 85 m, Q = 60 m³/s` menggunakan peta pemilihan turbin | Modul evaluasi `TechnicalLibrary` |
| `W2-QIZ-010` | `docs/media/curriculum/quiz/quiz-10-motoring-risk-closed-gates.svg` | Mengapa pemutus tenaga harus membuka saat gerbang tertutup `0%`? (`GENERATOR_MOTORING_RISK`) | Modul evaluasi `Simulator` warnings |

---

### KATEGORI 25: Hero 360° Turntable Showcase Loops, Mobile Responsive Demo & Museum Kiosk Displays (`18 file`)

> **Celah yang Ditutup:** Gelombang 1 membuat 5 video demo halaman aplikasi (`overview`, `anatomy`, `runner-5-modes`, `journey`, `simulator`). Gelombang 2 menambahkan **6 loop turntable 360° komponen hero murni** (ideal untuk dokumentasi, galeri showcase, & media pameran), **demo khusus layar mobile `390×844`**, serta **4 aset layar kios museum sains (Persona P3/P4)**.

#### 25A. 6 Hero Component 360° Turntable Loops (`12 file`: `.webm` VP9 + `.gif` dalam `docs/media/turntables/`)

| Range ID Aset | Target File Path (`docs/media/turntables/...`) | Subjek 360° Turntable (6 s, `1080×1080` / `600×600` GIF) | Lokasi Penggunaan |
| --- | --- | --- | --- |
| `W2-TRN-001` – `W2-TRN-002` | `turntable-francis-runner.webm`, `turntable-francis-runner.gif` | Runner Francis 15-sudu + crown + band berputar 360° di studio gelap | `README.md`, galeri hero `ComponentInspector` / media showcase |
| `W2-TRN-003` – `W2-TRN-004` | `turntable-spiral-casing.webm`, `turntable-spiral-casing.gif` | Volute Spiral Casing (cutaway & solid) berputar 360° | Dokumentasi & pameran |
| `W2-TRN-005` – `W2-TRN-006` | `turntable-24pole-rotor.webm`, `turntable-24pole-rotor.gif` | Rotor 24-kutub menonjol + kumparan medan tembaga berputar 360° | Dokumentasi & pameran |
| `W2-TRN-007` – `W2-TRN-008` | `turntable-stator-winding.webm`, `turntable-stator-winding.gif` | Inti laminasi stator & anyaman end-winding Roebel berputar 360° | Dokumentasi & pameran |
| `W2-TRN-009` – `W2-TRN-010` | `turntable-gsu-transformer.webm`, `turntable-gsu-transformer.gif` | Trafo Step-Up 11/132 kV + bushing porselen + radiator sirip berputar 360° | Dokumentasi & pameran |
| `W2-TRN-011` – `W2-TRN-012` | `turntable-concrete-dam-spillway.webm`, `turntable-concrete-dam-spillway.gif` | Bendungan beton gravitasi + spillway + menara intake berputar 360° | Dokumentasi & pameran |

#### 25B. 2 Mobile Responsive Showcase Loops (`docs/media/`)

| ID Aset | Target File Path | Spesifikasi | Lokasi Penggunaan |
| --- | --- | --- | --- |
| `W2-MOB-001` | `docs/media/demo-mobile-responsive-390x844.webm` | Video vertikal `390×844` (30 fps, 10 s) memamerkan mobile nav drawer, 2D fallback/LOD1, dan inspector responsif | `README.md`, presentasi responsivitas mobile (`AppShell.tsx:102–138`) |
| `W2-MOB-002` | `docs/media/demo-mobile-responsive-390x844.gif` | Versi GIF ringkas `360×780` untuk pratinjau langsung di GitHub/docs | `README.md` & PR preview |

#### 25C. 4 Museum Kiosk & Exhibition Display Assets (`docs/media/kiosk/`)

| ID Aset | Target File Path | Spesifikasi | Lokasi Penggunaan |
| --- | --- | --- | --- |
| `W2-KSK-001` | `docs/media/kiosk/kiosk-attract-banner-1080p.png` | `1920×1080` Layar tunggu kios layar sentuh *"Touch to Explore a 50 MW Francis Hydro Plant"* | Pameran museum sains / layar sentuh laboratorium |
| `W2-KSK-002` | `docs/media/kiosk/kiosk-attract-banner-4k.png` | `3840×2160` Layar dinding museum 4K ultra-tajam | Pameran edukasi energi / booth kampus |
| `W2-KSK-003` | `docs/media/kiosk/kiosk-standee-rollup-80x200cm.pdf` | Banner berdiri cetak vektor `80×200 cm` (CMYK-safe / high-res PDF) memperkenalkan DENRYU | Booth pameran teknologi & kuliah tamu |
| `W2-KSK-004` | `docs/media/kiosk/kiosk-qr-companion-card.svg` | Kartu meja akrilik A5 dengan bingkai QR untuk pengunjung membuka DENRYU di ponsel pribadi | Meja pameran kios pendamping |

---

### KATEGORI 26: Developer Docs, FastAPI/OpenAPI Branding, Report Export Templates & Visual QA Calibration Targets (`15 file`)

> **Celah yang Ditutup:** Melengkapi sisi rekayasa perangkat lunak DENRYU: branding dokumentasi **FastAPI `/docs`** (`apps/api/app/main.py`), diagram sekuens API & arsitektur **Web Worker WASM** (`simulation.worker.ts`), piramida pengujian (`TEST_PLAN.md`), template watermark/header/footer ekspor laporan, serta **4 target kalibrasi QA rendering** (Macbeth colorchecker, UV checker `1 m`, bola referensi HDRI, dan spesimen tipografi).

#### 26A. 4 FastAPI/OpenAPI & Engine Architecture Diagrams (`docs/media/api/`)

| ID Aset | Target File Path | Deskripsi Teknis | Lokasi Pemasangan / Referensi |
| --- | --- | --- | --- |
| `W2-DEV-001` | `docs/media/api/api-openapi-swagger-logo.svg` | Logo banner dokumentasi Swagger `/docs` *"DENRYU Engineering Analytics API v1.0"* | `apps/api/app/main.py:15–20` (kustomisasi header Swagger UI opsional) & `API_CONTRACT.md` |
| `W2-DEV-002` | `docs/media/api/api-endpoint-sequence-diagram.svg` | Diagram sekuens seluruh endpoint `/api/v1/health`, `/plant/unit-01`, `/analytics/sensitivity-sweep`, `/analytics/validate-output` | `API_CONTRACT.md` §4–5 & `docs/` |
| `W2-DEV-003` | `docs/media/api/api-error-envelope-anatomy.svg` | Diagram anatomi error envelope `400 / 422 / 500` + header `X-Request-Id` sesuai `apps/api/app/main.py:31–89` | `API_CONTRACT.md` §6 |
| `W2-DEV-004` | `docs/media/api/wasm-worker-architecture-diagram.svg` | Diagram aliran pesan `simulatorStore.ts` ↔ `simulationBridge.ts` ↔ `simulation.worker.ts` ↔ `denryu_engine_bg.wasm` | `ARCHITECTURE.md` & dokumentasi developer |

#### 26B. 3 QA Test Pyramid & Contributor Asset Pipeline Diagrams (`docs/media/dev/`)

| ID Aset | Target File Path | Deskripsi Teknis | Lokasi Pemasangan / Referensi |
| --- | --- | --- | --- |
| `W2-DEV-005` | `docs/media/dev/qa-test-pyramid-parity.svg` | Piramida pengujian: Rust unit tests + Pytest parity `< 1e-5` + Vitest 5 suite + Playwright E2E | `TEST_PLAN.md` & `README.md` |
| `W2-DEV-006` | `docs/media/dev/asset-coordinate-axis-reference.svg` | Diagram visual sistem sumbu `+Y Up / +X Downstream / 1 unit = 1 m` + origin `(0, 0, 0)` di pusat poros Francis | `ASSET_GUIDELINES.md` §1 (panduan kontributor 3D) |
| `W2-DEV-007` | `docs/media/dev/asset-lod-budget-infographic.svg` | Infografis batas poligon & ukuran file `LOD0 (≤150k)` → `LOD1 (≤75k)` → `2D SVG Fallback` | `ASSET_GUIDELINES.md` §3–4 |

#### 26C. 4 Export / Report Template & Release Assets (`apps/web/public/images/export/`)

| ID Aset | Target File Path | Spesifikasi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W2-EXP-001` | `apps/web/public/images/export/report-footer-disclaimer-bar.svg` | Bar footer cetak/ekspor berisi teks disclaimer *"Illustrative Synthetic Baseline — Not SCADA Telemetry"* + slot timestamp | Modul ekspor PDF/PNG pada `EngineeringInsightsPage.tsx` & `GenerationSimulatorPage.tsx` |
| `W2-EXP-002` | `apps/web/public/images/export/report-scenario-badge-strip.svg` | Strip header ringkasan Skenario A–F untuk lembar laporan simulasi | Template ekspor hasil `Simulator` |
| `W2-EXP-003` | `apps/web/public/images/export/report-watermark-synthetic.svg` | Watermark sudut transparan halus `SYNTHETIC EDUCATIONAL MODEL · DENRYU` untuk tangkapan layar 3D | Overlay opsional saat ekspor screenshot `PlantScene.tsx` |
| `W2-EXP-004` | `apps/web/public/images/export/social-release-card-v1.png` | Kartu pengumuman rilis versi (`1200×630`) bergaya engineering blueprint untuk GitHub Releases & publikasi | GitHub Releases / pengumuman proyek |

#### 26D. 4 Visual QA & Rendering Calibration Reference Targets (`docs/media/qa/`)

| ID Aset | Target File Path | Spesifikasi | Lokasi Penggunaan (QA & Debugging) |
| --- | --- | --- | --- |
| `W2-QA-001` | `docs/media/qa/calib-pbr-macbeth-colorchecker.png` | Chart 24-patch Macbeth ColorChecker + bola referensi roughness/metalness (`0.0 → 1.0`) untuk kalibrasi Three.js tone mapping | QA visual `StudioLighting.tsx` & LUT baru |
| `W2-QA-002` | `docs/media/qa/calib-uv-checker-denryu-1024.png` | Peta UV checkerboard `1024×1024` berlabel `DENRYU 1m` + panah orientasi `U/V` | Verifikasi UV unwrap bebas distorsi pada model `.glb` baru |
| `W2-QA-003` | `docs/media/qa/calib-hdri-chrome-matte-balls.png` | Gambar referensi bola krom (refleksi) & bola abu 18% (difus) untuk membandingkan seluruh 7 HDRI studio | QA pencahayaan `apps/web/public/env/*.hdr` |
| `W2-QA-004` | `docs/media/qa/calib-typography-specimen-sheet.svg` | Lembar uji spesimen gabungan `Space Grotesk` + `Inter` + `JetBrains Mono tabular-nums` + `KaTeX` (memastikan angka sejajar tanpa jitter) | Audit tipografi `tokens.css` & `KaTeXFormula.tsx` |

---

## 4. Matriks Pemasangan Cepat Berdasarkan Modul Codebase

| File / Modul di Codebase DENRYU | Aset Gelombang 2 yang Dipasang di Sana |
| --- | --- |
| `apps/web/src/components-3d/loaders/plantModelLoader.ts` | 30 individual `-lod1.glb` (`W2-3D-001..030`) untuk melengkapi 36/36 profil mobile |
| `apps/web/src/components-3d/PlantScene.tsx` & `ComponentGroup.tsx` | 6 ViewCube faces (`W2-GIZ-001..006`), 10 spatial HUD markers (`W2-HUD-001..010`), 6 MatCaps (`W2-MAT-001..006`), 5 LUTs (`W2-LUT-001..005`), 4 Skyboxes (`W2-SKY-001..004`), 7 cursors (`W2-CUR-001..007`), `denryu-xray-blueprint-cutaway.glsl`, `denryu-section-cut-cap.glsl`, `aux-elevation-datum-pillars.glb` |
| `apps/web/src/components-3d/StudioLighting.tsx` | 3 HDRI tambahan (`W2-ENV-001..003`: classroom daylight, overcast valley, high-contrast rim) |
| `apps/web/src/components-3d/effects/FlowVisualizers.tsx` | `aux-cavitation-vortex-rope.glb`, `denryu-cavitation-vortex.glsl`, `denryu-em-airgap-flux.glsl`, `overlay-velocity-magnitude-1d-lut.png`, `overlay-efficiency-zone-1d-lut.png` |
| `apps/web/src/components-3d/subsystems/SubAReservoirDam.tsx` .. `SubFDischarge.tsx` & `Powerhouse.tsx` | 8 pre-sliced cutaway `.glb` (`W2-3D-031..038`), 9 auxiliary assemblies (`W2-3D-044..052`), 12 set PBR baru (`W2-PBR-001..012`), 5 failure overlays (`W2-OVR-001..005`), 10 decal baru (`W2-DEC-001..010`), `denryu-zebra-curvature.glsl`, `denryu-thermal-ir-hotspot.glsl` |
| `apps/web/src/components/PlantSchematic2DFallback.tsx` | 6 zoom-in subsystem cutaway SVG (`W2-2D-001..006`), `plant-cross-section-2d-light-print.svg`, `plant-cross-section-2d-high-contrast.svg` |
| `apps/web/src/components/WebGLBoundary.tsx` & `ErrorBoundary.tsx` | `state-webgl-context-lost.svg`, `state-module-error-boundary.svg` |
| `apps/web/src/components/ui/KaTeXFormula.tsx` & `index.html` | 20 self-hosted `KaTeX_*.woff2` (`W2-FNT-001..020`), `katex-denryu-dark-lab.css`, `denryu-print-report.css` |
| `apps/web/src/app/AppShell.tsx` | 6 route nav icons (`W2-ICO-001..006`), 4 global utility icons (`W2-ICO-045..048`), `overlay-keyboard-shortcuts-map.svg` |
| `apps/web/src/features/overview/OverviewPage.tsx` | 7 conversion-chain cards (`W2-2D-010..016`), 12 bilingual subsystem audio intros (`W2-SUBV-001..012`), `overlay-3d-navigation-gesture-guide.svg` |
| `apps/web/src/features/plant-anatomy/AnatomyToolbar.tsx` & `HierarchyTree.tsx` | 14 toolbar/tree micro-icons (`W2-ICO-014..027`) |
| `apps/web/src/features/plant-anatomy/ComponentInspector.tsx` | 36 component context locators (`W2-LOC-001..036`), 7 tab icons (`W2-ICO-007..013`), 4 comparative 3D models (`W2-3D-039..042`), `component-relationship-graph-36.svg`, 5 deep diagrams (`W2-2D-017..021`), `sfx-ui-tab-switch.ogg` |
| `apps/web/src/features/energy-journey/EnergyJourneyPage.tsx` | 9 ID voiceovers (`W2-LOCA-001..009`), 18 EN+ID WebVTT captions (`W2-VTT-001..018`), transport icons (`W2-ICO-028..032`) |
| `apps/web/src/features/simulator/GenerationSimulatorPage.tsx`, `ControlDeck.tsx`, `SimulationCharts.tsx` | 8 live-drivable vector gauges (`W2-GAU-001..008`), `state-wasm-init-fault.svg`, 4 Recharts header icons (`W2-ICO-041..044`), simulator icons (`W2-ICO-028..036`), 60 Hz & idle ambient audio (`W2-AUD-001..003`), mechanical/UI SFX (`W2-SFX-001..012`) |
| `apps/web/src/features/insights/EngineeringInsightsPage.tsx` & `insightsEngine.ts` | 8 diagnostic rule cards (`W2-INS-001..008`), 4 sensitivity sweep + parity badge (`W2-INS-009..013`), 4 category icons (`W2-ICO-037..040`), `diagram-sankey-nominal-50mw.svg`, `chart-scenario-a-to-f-radar.svg`, export templates (`W2-EXP-001..003`) |
| `apps/web/src/features/library/TechnicalLibraryPage.tsx` | 5 analytical physics charts (`W2-CHT-001..005`), 4 model assumption cards (`W2-LIB-001..004`), 7 technical standard cards (`W2-REF-001..007`), 3 A11y palette guides (`W2-A11-001..003`) |
| `apps/api/app/main.py` & dokumentasi (`README.md`, `docs/`, `API_CONTRACT.md`, `TEST_PLAN.md`) | 4 API/WASM visuals (`W2-DEV-001..004`), 3 QA/pipeline diagrams (`W2-DEV-005..007`), 4 QA calibration targets (`W2-QA-001..004`), 60 curriculum files (`W2-SLD`, `W2-FLC`, `W2-QIZ`), 18 turntable/mobile/kiosk assets (`W2-TRN`, `W2-MOB`, `W2-KSK`), 4 3D-print STLs (`W2-3D-053..056`), 4 localized ID print PDFs/PNG (`W2-IDM-001..004`) |

---

## 5. Urutan Prioritas Produksi yang Direkomendasikan (Gelombang `W2-P0` → `W2-P3`)

1. **`W2-P0` (Kritis Aksesibilitas, Offline & Performa Mobile — `124 file`):**
   - `Kat. 20A–20C` (`28 file`): 20 self-hosted `KaTeX` `.woff2`, 2 CSS offline/print, & 6 error/recovery state SVGs.
   - `Kat. 13A` (`30 file`): 30 individual `-lod1.glb` melengkapi 36/36 komponen siap mobile.
   - `Kat. 17A, 17B, 17E` (`45 file`): 6 zoom-in subsystem 2D SVG, 3 master graph/theme schematics, & 36 component context locators.
   - `Kat. 22B, 22E` (`21 file`): 18 WebVTT captions (EN + ID) + 3 A11y guides untuk pemenuhan WCAG 2.1 AA segera.
2. **`W2-P1` (Kedalaman Visual 3D, Instrumen Ruang Kontrol & Analitik — `220 file`):**
   - `Kat. 13B–13D` (`22 file`): 8 pre-sliced cutaway `.glb`, 4 comparative turbines, & 10 auxiliary assemblies.
   - `Kat. 14A–14D` (`54 file`): 12 set PBR baru, 7 diagnostic overlays, & 10 industrial decals baru.
   - `Kat. 15` (`18 file`): 6 MatCaps, 5 LUTs, 3 classroom/valley HDRIs, & 4 skyboxes.
   - `Kat. 16` (`22 file`): 6 ViewCube faces, 10 spatial HUD markers, & 6 GLSL shaders lanjutan.
   - `Kat. 17C–17D` (`12 file`): 7 overview chain cards & 5 engineering diagrams.
   - `Kat. 18` (`29 file`): 8 diagnostic rule cards, 5 sweep/parity visuals, 5 analytical charts, 4 assumption cards, 7 reference standard cards.
   - `Kat. 19` (`15 file`): 8 live-drivable vector gauges & 7 engineering cursors.
   - `Kat. 21` (`48 file`): 48 custom engineering micro-icons.
3. **`W2-P2` (Lokalisasi Audio Penuh, 60 Hz & Turntable Showcase — `61 file`):**
   - `Kat. 22A, 22C, 22D` (`27 file`): 9 ID voiceovers, 12 bilingual subsystem audio intros, 6 ID print/light-brand assets.
   - `Kat. 23` (`16 file`): 4 ambient 60 Hz/idle beds & 12 mechanical/UI SFX.
   - `Kat. 25` (`18 file`): 6 hero 360° turntable WebM/GIF, mobile responsive demo, & 4 kiosk displays.
4. **`W2-P3` (Kurikulum Edukasi, Cetak 3D & Dokumentasi Developer/QA — `79 file`):**
   - `Kat. 13E` (`4 file`): 4 watertight `.stl` desk models.
   - `Kat. 24` (`60 file`): 12 lecture slides + PDF deck, 36 component flashcards + A4 PDF, & 10 diagnostic quiz cards.
   - `Kat. 26` (`15 file`): FastAPI/OpenAPI branding, WASM/QA diagrams, export templates, & 4 rendering calibration targets.

---

## 6. Checklist Validasi Kualitas Sebelum Pemasangan

- [ ] **Zero-Overlap Check:** Tidak ada satu pun dari 484 file Gelombang 2 yang menimpa 467 file Gelombang 1.
- [ ] **glTF / STL Validation:** Seluruh 52 `.glb` baru lolos pengecekan skema glTF 2.0, sumbu `+Y Up / +X Downstream`, skala `1 unit = 1 m`; 4 `.stl` lolos uji manifold watertight (`0` non-manifold edges).
- [ ] **Texture & LUT Verification:** Seluruh PBR power-of-two (`1024×1024`), ORM terpacking kanal R=AO / G=Roughness / B=Metallic, `.cube` LUT valid 33³ RGB `[0, 1]`.
- [ ] **SVG & XML Integrity:** Seluruh file `.svg` valid XML (bebas unescaped `&`), menggunakan `viewBox` standar, dan layer interaktif (`gauges`, `schematics/subsystems`) memakai `id` konsisten.
- [ ] **Audio & WebVTT Sync:** Seluruh `.ogg` Opus 48 kHz bebas klik loop, `.mp3` voiceover `-16 LUFS`, dan `.vtt` valid sintaks W3C WebVTT.
- [ ] **License Tracking:** Seluruh 484 aset baru dicatat lengkap dengan asal & lisensi di `assets/ASSET_LICENSE_LOG.md` saat diproduksi.
- [ ] **Source Code Untouched:** Tidak ada perubahan pada `apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, atau `data/`.
