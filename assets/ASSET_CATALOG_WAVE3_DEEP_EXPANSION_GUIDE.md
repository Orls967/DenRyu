# DENRYU — Katalog Ekspansi Aset Gelombang 3 (Deep Expansion) & Petunjuk Pemasangan Lengkap

> **Dokumen ini adalah panduan ekspansi Gelombang 3 (Wave 3 — Deep Expansion)** yang memetakan **466 file aset tambahan baru** lintas **14 kategori baru (Kategori 27 – Kategori 40)** untuk proyek **DENRYU — Power Plant Anatomy & Energy Systems Explorer** (`denryu-hydro-unit-01`, PLTA konvensional Francis 50 MW / 24-kutub / 50 Hz) dengan **0% duplikasi** terhadap **951 file aset** yang telah diproduksi pada Gelombang 1 (`467 file`, Kat 1–12) dan Gelombang 2 (`484 file`, Kat 13–26).
>
> **Status & Batasan Dokumen:** Hanya analisis, daftar spesifikasi aset, dan peta lokasi pemasangan di codebase. Tidak ada aset biner Gelombang 3 yang dibuat dalam tahap ini, dan **tidak ada satu pun kode aplikasi** (`apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, `data/`) yang diubah.

---

## 1. Ringkasan Eksekutif & Jaminan Zero-Overlap

| Gelombang | Cakupan Kategori | Dokumen Panduan | Jumlah File | Status |
| --- | --- | --- | ---: | --- |
| **Gelombang 1** | Kategori 1 – Kategori 12 | [`ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`](./ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) | **467 file** | Selesai & tervalidasi (`78.70 MB`) |
| **Gelombang 2** | Kategori 13 – Kategori 26 | [`ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md) | **484 file** | Selesai & tervalidasi (`58.44 MB`) |
| **Gelombang 3 (Dokumen Ini)** | **Kategori 27 – Kategori 40** | **`ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md`** | **466 file** | Terpetakan 100% — siap diproduksi |
| **TOTAL EKOSISTEM DENRYU** | **40 Kategori Aset Lengkap** | **3 Dokumen Katalog Modular** | **1.417 file** | 0% tumpang tindih path/konsep |

### Tabel Rekapitulasi 14 Kategori Baru Gelombang 3 (Kategori 27 – Kategori 40)

| No | Kategori Ekspansi (Gelombang 3) | Direktori Target Utama (Baru — 0% Overlap) | Jumlah File | Prioritas |
| :---: | --- | --- | ---: | :---: |
| **27** | Ekspansi Model 3D Tahap 3 (6 Scenario 3D States, 12 Hardware Detail, 10 Powerhouse Realism Props, 8 Dynamic VFX Meshes, 6 Hydro Archetype Dioramas) | `apps/web/public/models/{states,hardware,props,vfx-meshes,archetypes}/` | **42** | W3-P0 / W3-P1 |
| **28** | Paket Animasi 3D Ter-Rig (`glTF 2.0` Embedded Keyframe `AnimationClip` `.glb`) | `apps/web/public/models/animated/` | **14** | W3-P1 |
| **29** | PBR Lanjutan Tahap 3 (8 Material Baru), 4 Industrial Trim Sheets (`2048²`) & 12 Floating Normal Decals | `apps/web/public/textures/{pbr-w3,trim-sheets,normal-decals}/` | **48** | W3-P1 |
| **30** | 36 Light-Mode / Print-Ready Component CAD Blueprints & 6 Subsystem 3-View Orthographic Projection Plates | `apps/web/public/images/{blueprints-light,orthographics}/` | **42** | W3-P0 |
| **31** | 36 Diagram Mode Kegagalan & Pemeliharaan Per Komponen + 8 Kartu Root-Cause `WarningCode` Simulator | `apps/web/public/images/{maintenance,warnings-cards}/` | **44** | W3-P0 |
| **32** | Dataset Telemetri & Referensi Siap Pakai (12 CSV Fisika Terhitung + 12 Bonus Challenge/Camera/Theme Preset JSON) | `docs/media/datasets/`, `apps/web/public/data-packs/` | **24** | W3-P2 |
| **33** | 24 Diagram Fisika & Rekayasa Hidrolik-Elektrik Tingkat Universitas (TEL/HGL, Joukowsky, $N_s$, P-Q Curve, Proteksi `87G/87T/32`, Black-Start) | `apps/web/public/images/physics-deep/` | **24** | W3-P1 |
| **34** | Ekspansi Lokalisasi Multi-Bahasa (`ja` Jepang + `es` Spanyol: 36 file), 36 Audio Brief Komponen Kanonik & 12 Walkthrough Skenario A–F Bilingual | `apps/web/public/audio/{voiceover/{ja,es},captions/{ja,es},components/en,scenarios/{en,id}}/` | **84** | W3-P2 |
| **35** | 8 Multi-Layer Dynamic Crossfade Acoustic Stems & 10 Accessibility Data-Sonification Cues (`.ogg` Opus) | `apps/web/public/audio/{stems,sonification}/` | **18** | W3-P2 |
| **36** | 8 Frame Caustics Bawah Air, 6 Procedural Shader Noise Maps (Curl, Blue Noise, Voronoi) & 6 Baked Ground/Pit AO Shadow Maps | `apps/web/public/textures/{caustics,procedural,shadows}/` | **20** | W3-P0 / W3-P1 |
| **37** | Ekspansi Design System UI (12 Variable Badges, 6 Subsystem Ribbons, 6 Scenario Detail Strips, 6 Loading Skeletons, 6 Sertifikat & Brand Ext) | `apps/web/public/icons/variables/`, `apps/web/public/images/{ribbons,scenarios-detail,skeletons,brand-ext}/` | **36** | W3-P0 / W3-P1 |
| **38** | 9 Animated Micro-Loops Per Tahap Energy Journey (`.webm`+`.gif`) & 6 Animated Clips Skenario A–F (`.webm`+`.gif`) | `docs/media/{stage-loops,scenario-loops}/` | **30** | W3-P3 |
| **39** | Paket Kurikulum Lanjutan (2 Buku Panduan Dosen EN/ID, 4 Modul Lab PDF, 6 Poster Dinding A3 & 4 Kit Cetak 3D Mekanis `.stl`) | `docs/media/curriculum/{manuals,wall-charts}/`, `docs/media/3d-print/kit/` | **16** | W3-P3 |
| **40** | Paket Publikasi Akademik (6 IEEE Vector Figures), 6 Social Showcase Carousels, 6 Playwright Visual Regression Baselines & 6 Repo/Exhibition Graphics | `docs/media/{publishing,baselines}/` | **24** | W3-P3 |
| | **TOTAL ASET EKSPANSI GELOMBANG 3** | | **466 file** | |

---

## 2. Landasan Audit Codebase Gelombang 3

Analisis mendalam terhadap kode inti yang belum sepenuhnya dieksploitasi di Gelombang 1 & 2 mengungkap peluang konkret berikut:
1. **`apps/web/src/components-3d/effects/FlowVisualizers.tsx:145–208`:** Saat ini efek aliran air, pusaran runner, paket listrik, cincin torsi, dan cincin fluks magnet masih memakai geometri primitif (`coneGeometry`, `sphereGeometry`, `torusGeometry`) tanpa mesh VFX khusus, tanpa peta caustics bawah air, dan tanpa blue-noise dithering.
2. **`apps/web/src/components-3d/subsystems/SubA`..`SubF` & `Powerhouse.tsx`:** Banyak sub-struktur detail (blok jangkar penstock, tangga industri powerhouse, railing pengaman, lampu puncak bendungan, arrestor & live-tank SF₆ switchyard, relai Buchholz trafo, figur skala manusia `1.75 m`, dan penampakan kondisi fisik Scenario C/D seperti muka air waduk turun ke 55 m atau erosi sudu kavitasi) belum memiliki aset 3D khusus maupun `AnimationClip` glTF ter-rig.
3. **`apps/web/src/features/plant-anatomy/ComponentInspector.tsx:320–344` & `crates/denryu-engine/src/types.rs:76–85`:** Semua **36 komponen** punya data `potentialFailureModes` & `maintenanceConsiderations` di `components.json`, dan mesin Rust punya **8 `WarningCode` spesifik**, namun Gelombang 1 baru memiliki 8 gambar kegagalan umum dan 8 ikon kecil (belum ada 36 diagram troubleshooting komponen maupun 8 kartu root-cause warning interaktif).
4. **Cetak Kelas, Praktikum Data & Multi-Bahasa:** Belum tersedia blueprint CAD latar putih (36 komponen) + proyeksi ortografik 3-tampak (6 subsistem), dataset CSV terhitung dari rumus `denryu-engine` untuk analisis Excel/Python/MATLAB mahasiswa, audio brief untuk tiap 36 komponen, lokalisasi Jepang (`ja` — selaras etimologi *DENRYU / 電流*) & Spanyol (`es`), maupun buku panduan dosen & visual regression baseline Playwright.

---

## 3. Daftar Lengkap 466 Aset Gelombang 3 & Petunjuk Pemasangan

---

### KATEGORI 27: Ekspansi Model 3D Tahap 3 — Scenario 3D States, Micro-Detail Hardware, Realism Props, VFX Meshes & Hydro Archetype Dioramas (`42 file`)

*Semua file berformat glTF 2.0 binary (`.glb`), sumbu `+Y Up / +X Downstream`, skala `1 unit = 1 m`.*

#### 27A. 6 Scenario-Driven 3D Operating State Meshes (`apps/web/public/models/states/`)

| ID Aset | Target File Path | Deskripsi Geometri & Kondisi Fisika | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-3D-001` | `apps/web/public/models/states/state-reservoir-drawdown-55m.glb` | Badan air waduk surut (`Y = 56 m`, bukan `86 m`) memperlihatkan sisi hulu bendungan & garis surut untuk **Skenario C** (`netHeadM = 55 m`) | `SubAReservoirDam.tsx:224–255` (`comp-reservoir` saat `netHeadM < 65`) |
| `W3-3D-002` | `apps/web/public/models/states/state-reservoir-flood-spillway-overflow.glb` | Tirai aliran banjir parabolik melimpah di 3 pintu radial spillway, memantul dari flip bucket ke kolam olak | `SubAReservoirDam.tsx:429–517` (`comp-spillway` saat `netHeadM > 100` / flood) |
| `W3-3D-003` | `apps/web/public/models/states/state-runner-cavitation-damaged.glb` | Varian runner Francis dengan lekukan pitting kavitasi di trailing edge & keausan seal band untuk **Skenario D** (`turbineEfficiencyRef = 0.78`) | `SubCTurbine.tsx:390–478` (saat `turbineEfficiencyRef <= 0.80` atau tab `Failure & Maint.`) |
| `W3-3D-004` | `apps/web/public/models/states/state-trash-rack-clogged-debris.glb` | Akumulasi batang kayu, ranting, dan sedimen tersangkut di depan 12 bilah trash rack untuk demo rugi masuk $\Delta h_\text{entrance}$ | `SubAReservoirDam.tsx:350–377` (`comp-trash-rack` mode failure/edukasi) |
| `W3-3D-005` | `apps/web/public/models/states/state-stoplog-dewatered-draft-tube.glb` | Konfigurasi pengeringan perawatan: stoplog terpasang penuh + pompa submersible penguras & selang buang di outlet | `SubFDischarge.tsx:27–55` (`comp-draft-tube-outlet` mode maintenance) |
| `W3-3D-006` | `apps/web/public/models/states/state-breaker-open-trip-arc-shield.glb` | Pemutus tenaga & disconnector dalam posisi mekanis terbuka jelas (`OPEN`) dengan celah isolasi udara nyata | `SubEElectrical.tsx:223–251,367–374` (`Shutdown` / `ZeroFlowMotoringRisk`) |

#### 27B. 12 Micro-Detail Mechanical & Electrical Hardware Parts (`apps/web/public/models/hardware/`)

| ID Aset | Target File Path | Deskripsi Geometri | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-3D-007` | `apps/web/public/models/hardware/hw-penstock-anchor-saddle-block.glb` | Blok beton penahan gaya dorong (thrust anchor block) detail dengan cincin ekspansi & angkur baut batu | `SubBConveyance.tsx:161–173` (mengganti kotak polos penyangga penstock) |
| `W3-3D-008` | `apps/web/public/models/hardware/hw-penstock-manhole-air-valve.glb` | Lubang orang inspeksi (manhole) berbaut + katup pemasukan udara anti-vakum pencegah tekuk pipa | `SubBConveyance.tsx:138–176` (`comp-penstock`) |
| `W3-3D-009` | `apps/web/public/models/hardware/hw-wicket-gate-shear-pin-linkage.glb` | Perakitan tuas penggerak, shear pin pengaman patah, turnbuckle, & bushing perunggu pada 1 wicket gate | `SubCTurbine.tsx:361–387` (`comp-guide-vanes` close-up) |
| `W3-3D-010` | `apps/web/public/models/hardware/hw-shaft-flange-coupling-bolts.glb` | Flens kopling tempa dengan 12 baut reamer presisi, mur penegang hidrolik, & pasak geser | `SubCTurbine.tsx:494–505` (`comp-main-shaft`) |
| `W3-3D-011` | `apps/web/public/models/hardware/hw-shaft-mechanical-carbon-seal.glb` | Seal poros mekanis cincin karbon di atas head cover pemisah sumur basah turbin & lantai bantalan | `SubCTurbine.tsx:480–507` / `SubDGenerator.tsx:177–207` |
| `W3-3D-012` | `apps/web/public/models/hardware/hw-generator-slip-ring-brush-assembly.glb` | 3 cincin kolektor tembaga beralur + pemegang sikat karbon berpegas + rumah pelindung transparan | `SubDGenerator.tsx:325–352` (`comp-excitation-system`) |
| `W3-3D-013` | `apps/web/public/models/hardware/hw-buchholz-gas-relay-conservator.glb` | Relai proteksi gas Buchholz, silinder silica-gel breather, pipa kompensator & katup pelepas tekanan | `SubEElectrical.tsx:309–323` (`comp-step-up-transformer`) |
| `W3-3D-014` | `apps/web/public/models/hardware/hw-switchyard-surge-arrester-counter.glb` | Surge arrester oksida logam ZnO 132 kV + cincin perata korona & penghitung sambaran petir analog | `SubEElectrical.tsx:351–356` (`comp-switchyard`) |
| `W3-3D-015` | `apps/web/public/models/hardware/hw-switchyard-sf6-live-tank-breaker.glb` | Ruang pemutus SF₆ kepala-T 132 kV detail dengan manometer densitas gas & boks mekanisme pegas | `SubEElectrical.tsx:357–366` (`comp-switchyard`) |
| `W3-3D-016` | `apps/web/public/models/hardware/hw-switchyard-ct-oil-head.glb` | Kepala trafo arus (CT) 132 kV terisi minyak dengan jendela bellow & kotak terminal sekunder | `SubEElectrical.tsx:375–380` (`comp-switchyard`) |
| `W3-3D-017` | `apps/web/public/models/hardware/hw-spillway-tainter-trunnion-hoist.glb` | Pin trunnion pintu radial Tainter, balok jangkar beton, drum kerek tali baja, & pelat seal samping | `SubAReservoirDam.tsx:466–493` (`comp-spillway`) |
| `W3-3D-018` | `apps/web/public/models/hardware/hw-intake-hoist-house-winch.glb` | Silinder hoist hidrolik / derek kawat baja pengangkat pintu darurat di dalam rumah hoist puncak bendungan | `SubAReservoirDam.tsx:403–423` (`comp-intake-gate`) |

#### 27C. 10 Powerhouse Industrial Realism & Human-Scale Context Props (`apps/web/public/models/props/`)

| ID Aset | Target File Path | Deskripsi Geometri (`isDecorative: true`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-3D-019` | `apps/web/public/models/props/prop-engineer-scale-silhouette.glb` | Figur siluet insinyur museum setinggi `1.75 m` berhelm proyek (pembanding skala instan terhadap generator `8.8 m` & bendungan `92 m`) | `Powerhouse.tsx` (lantai generator `Y = 7.7`) & `SubAReservoirDam.tsx` (puncak bendungan) |
| `W3-3D-020` | `apps/web/public/models/props/prop-powerhouse-spiral-access-stair.glb` | Tangga baja galvanis bertingkat menghubungkan sumur turbin (`Y = 0`) ↔ lantai generator (`Y = 7.7`) ↔ galeri kontrol (`Y = 13.5`) | `Powerhouse.tsx` (sisi dalam dinding belakang `-Z`) |
| `W3-3D-021` | `apps/web/public/models/props/prop-safety-handrail-modular-2m.glb` | Segmen pagar pengaman kuning OSHA `2.0 m` dengan tiang stanchion, mid-rail & kickplate | `Powerhouse.tsx:76–80` (mengganti balok kuning tunggal) |
| `W3-3D-022` | `apps/web/public/models/props/prop-highbay-led-industrial-luminaire.glb` | Lampu gantung LED high-bay industri dengan reflektor aluminium di sepanjang rangka atap | `Powerhouse.tsx:92–98` (dipasang instanced di `trussXs`) |
| `W3-3D-023` | `apps/web/public/models/props/prop-transformer-fire-deluge-ring.glb` | Cincin pipa sprinkler deluge pemadam kebakaran & dinding tahan ledakan di sekitar bak trafo GSU | `SubEElectrical.tsx:257–265` (`comp-step-up-transformer` bund) |
| `W3-3D-024` | `apps/web/public/models/props/prop-cable-tray-ladder-rack.glb` | Rak tangga kabel galvanis berlubang menyalurkan kabel kontrol dari generator pit ke kubikel AVR & SCADA | `Powerhouse.tsx` (sepanjang dinding belakang & bawah lantai) |
| `W3-3D-025` | `apps/web/public/models/props/prop-dam-crest-guardrail-lamp.glb` | Tiang lampu jalan LED puncak bendungan detail + pagar pelindung beton & baja | `SubAReservoirDam.tsx:303–316` (mengganti bola kuning sederhana) |
| `W3-3D-026` | `apps/web/public/models/props/prop-maintenance-laydown-runner-stand.glb` | Dudukan baja perakitan rotor/runner (laydown pedestal) pada area servis lantai powerhouse | `Powerhouse.tsx` (ujung `+X` lantai generator) |
| `W3-3D-027` | `apps/web/public/models/props/prop-mobile-oil-purifier-cart.glb` | Unit filtrasi vakum oli trafo & bantalan beroda (detail skala lab teknik) | `Powerhouse.tsx` (dekat `env-oil-lift-pump-skid.glb`) |
| `W3-3D-028` | `apps/web/public/models/props/prop-emergency-eyewash-fire-cabinet.glb` | Stasiun cuci mata darurat & kabinet selang pemadam merah di dinding hall generator | `Powerhouse.tsx` (dinding belakang `Z0`) |

#### 27D. 8 Dynamic 3D Flow & Electromagnetic Effect Meshes (`apps/web/public/models/vfx-meshes/`)

| ID Aset | Target File Path | Deskripsi Geometri | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-3D-029` | `apps/web/public/models/vfx-meshes/vfx-water-chevron-arrow.glb` | Panah chevron hidrodinamis 3D melengkung rapi (pengganti `<coneGeometry>` primitif) | `FlowVisualizers.tsx:146–154` (`waterParticlesRef`) |
| `W3-3D-030` | `apps/web/public/models/vfx-meshes/vfx-swirl-ribbon-streamline.glb` | Pita streamline heliks menyapu mulus dari rumah keong melewati 20 wicket gate masuk ke runner | `FlowVisualizers.tsx:157–164` (`runnerMode === 'water_flow'`) |
| `W3-3D-031` | `apps/web/public/models/vfx-meshes/vfx-elec-energy-packet.glb` | Kapsul pulsa energi listrik berfaset halus (pengganti `<sphereGeometry>` primitif) | `FlowVisualizers.tsx:167–174` (`elecParticlesRef`) |
| `W3-3D-032` | `apps/web/public/models/vfx-meshes/vfx-torque-vector-ring-3d.glb` | Cincin panah torsi 3D terpahat dengan 3 kepala panah terarah untuk poros utama | `FlowVisualizers.tsx:177–188` (`torqueRingRef`) |
| `W3-3D-033` | `apps/web/public/models/vfx-meshes/vfx-airgap-flux-loop-3d.glb` | Tabung garis fluks dipol magnetik 3D tertutup melengkung `N → Inti Stator → S` | `FlowVisualizers.tsx:191–207` (`fluxGroupRef`, Stage 06) |
| `W3-3D-034` | `apps/web/public/models/vfx-meshes/vfx-spillway-hydraulic-jump-foam.glb` | Mesh buih lompatan hidrolik berombak di kolam olak hilir spillway | `SubAReservoirDam.tsx:494–514` (aktif bersama flood state) |
| `W3-3D-035` | `apps/web/public/models/vfx-meshes/vfx-draft-tube-diffuser-streamlines.glb` | 6 garis arus 3D melebar & melambat di dalam siku draft tube menunjukkan pemulihan tekanan | `FlowVisualizers.tsx` (Stage 09 `discharge` & `comp-draft-tube`) |
| `W3-3D-036` | `apps/web/public/models/vfx-meshes/vfx-cooling-thermal-convection-arrows.glb` | Panah sirkulasi 3D dua warna (biru udara dingin masuk, jingga udara hangat keluar ke 5 radiator) | `SubDGenerator.tsx:296–323` (saat `comp-cooling-system` dipilih) |

#### 27E. 6 Alternative Hydropower Plant Archetype Mini-Dioramas (`apps/web/public/models/archetypes/`)

| ID Aset | Target File Path | Deskripsi Mini-Diorama Pembanding Edukatif | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-3D-037` | `apps/web/public/models/archetypes/archetype-run-of-river-kaplan.glb` | Mini-diorama PLTA Run-of-River head rendah dengan bendung gerak & turbin Kaplan | `TechnicalLibraryPage.tsx` & `OverviewPage.tsx` (perbandingan arsitektur PLTA) |
| `W3-3D-038` | `apps/web/public/models/archetypes/archetype-high-head-pelton-mountain.glb` | Mini-diorama PLTA pegunungan head tinggi (`> 400 m`) dengan pipa pesat terjal & nosel Pelton | `TechnicalLibraryPage.tsx` & `OverviewPage.tsx` |
| `W3-3D-039` | `apps/web/public/models/archetypes/archetype-pumped-storage-reversible.glb` | Mini-diorama PLTA Pompa (Pumped Storage Hydro) 2 waduk atas-bawah dengan siklus dua arah | `TechnicalLibraryPage.tsx` |
| `W3-3D-040` | `apps/web/public/models/archetypes/archetype-underground-cavern-plant.glb` | Mini-diorama irisan gunung menampilkan gua powerhouse bawah tanah & ruang surge chamber | `TechnicalLibraryPage.tsx` |
| `W3-3D-041` | `apps/web/public/models/archetypes/archetype-arch-dam-canyon.glb` | Mini-diorama bendungan busur lengkung ganda (Arch Dam) pembanding bendungan gravitasi DENRYU | `ComponentInspector.tsx` (tab Overview `comp-dam`) |
| `W3-3D-042` | `apps/web/public/models/archetypes/archetype-small-micro-hydro-weir.glb` | Mini-diorama PLTMH (Micro-Hydro) saluran terbuka + bak penenang (forebay) skala desa | `TechnicalLibraryPage.tsx` |

---

### KATEGORI 28: Paket Animasi 3D Ter-Rig (`glTF 2.0` Embedded Keyframe `AnimationClip` `.glb` — `14 file`)

> **Celah yang Ditutup:** Seluruh `.glb` Gelombang 1 & 2 bersifat statis (digerakkan oleh skrip React). Kategori 28 menyediakan **14 aset `.glb` dengan trek `animations[]` keyframe glTF 2.0 tertanam** sehingga dapat langsung diputar via `useAnimations()` R3F maupun viewer glTF eksternal/kios museum.

| ID Aset | Target File Path | Klip Animasi Tertanam (`AnimationClip`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-ANM-001` | `apps/web/public/models/animated/anim-wicket-gate-sweep-0-to-100.glb` | `WicketGate_Open0To100` (20 sudu + regulating ring + 2 batang servomotor) | `SubCTurbine.tsx:249–263` (scrub waktu klip selaras `guideVaneOpeningPct`) |
| `W3-ANM-002` | `apps/web/public/models/animated/anim-francis-runner-exploded-sequence.glb` | `Runner_AxialExplode` (crown ↑, 15 sudu menyebar radial, band ↓, nose cone ↓↓) | `SubCTurbine.tsx` (`runnerMode === 'exploded'`) |
| `W3-ANM-003` | `apps/web/public/models/animated/anim-miv-90deg-valve-stroke.glb` | `MIV_OpenClose90Deg` (katup bola/kupu-kupu berputar 90° + lengan pemberat hidrolik) | `SubBConveyance.tsx:178–205` (`comp-main-inlet-valve`) |
| `W3-ANM-004` | `apps/web/public/models/animated/anim-intake-gate-emergency-drop.glb` | `IntakeGate_EmergencyDrop` (pintu darurat turun penuh menutup mulut intake) | `SubAReservoirDam.tsx:379–426` (`comp-intake-gate`) |
| `W3-ANM-005` | `apps/web/public/models/animated/anim-spillway-tainter-gate-lift.glb` | `Spillway_TainterLift` (3 pintu radial berputar naik menarik kawat hoist) | `SubAReservoirDam.tsx:466–493` (`comp-spillway`) |
| `W3-ANM-006` | `apps/web/public/models/animated/anim-surge-tank-water-hammer-oscillation.glb` | `SurgeTank_MassOscillation` (osilasi teredam kolom air saat trip beban mendadak) | `SubBConveyance.tsx:95–135` (`comp-surge-tank`) |
| `W3-ANM-007` | `apps/web/public/models/animated/anim-generator-24pole-sync-rotation.glb` | `Rotor24Pole_SyncSpin` (siklus 360° mulus rotor + 24 koil medan + 3 slip ring) | `SubDGenerator.tsx:209–246` (sinkron `angularSpeedRadS`) |
| `W3-ANM-008` | `apps/web/public/models/animated/anim-overhead-crane-rotor-lift.glb` | `Crane_RotorOverhaulLift` (troli bergerak ke pusat pit, mengait & mengangkat rotor) | `Powerhouse.tsx:106–119` (mode edukasi pemeliharaan besar) |
| `W3-ANM-009` | `apps/web/public/models/animated/anim-circuit-breaker-sync-close.glb` | `Breaker_3PoleSyncClose` (kontak 3-kutub menutup serempak pada sinkronisasi) | `SubEElectrical.tsx:223–251` (`comp-circuit-breaker`) |
| `W3-ANM-010` | `apps/web/public/models/animated/anim-switchyard-disconnector-open.glb` | `Disconnector_CenterBreak` (lengan pemisah 132 kV berputar 90° terbuka + earthing menutup) | `SubEElectrical.tsx:367–374` (`comp-switchyard`) |
| `W3-ANM-011` | `apps/web/public/models/animated/anim-startup-ramp-0-to-250rpm.glb` | `Unit_Startup30sSequence` (koreografi MIV buka → gate 15% → akselerasi runner 0→250 rpm) | `GenerationSimulatorPage.tsx` (`operatingCondition === 'startup'`) |
| `W3-ANM-012` | `apps/web/public/models/animated/anim-trash-rack-rake-cycle.glb` | `TrashRack_RakeCycle` (mesin garuk turun menyelam, menyapu kisi, & menuang sampah) | `SubAReservoirDam.tsx` (`aux-trash-rack-cleaning-machine.glb`) |
| `W3-ANM-013` | `apps/web/public/models/animated/anim-stoplog-dewatering-drop.glb` | `Stoplog_BayPlacement` (gantry monorail menurunkan 4 balok stoplog berurutan) | `SubFDischarge.tsx` (`comp-draft-tube-outlet`) |
| `W3-ANM-014` | `apps/web/public/models/animated/anim-full-plant-exploded-all-36.glb` | `Plant_ExplodeAll36` (seluruh 6 subsistem terurai harmonis sesuai `manifest.json`) | `PlantScene.tsx` (kios museum / viewer standalone) |

---

### KATEGORI 29: PBR Lanjutan Tahap 3 (8 Material Baru), 4 Industrial Trim Sheets (`2048²`) & 12 Floating Normal Decals (`48 file`)

*(0% overlap dengan 22 set PBR Gelombang 1 maupun 12 set PBR Gelombang 2!)*

#### 29A. 8 Material PBR Tambahan (`24 file`: `albedo.png`, `normal.png`, `orm.png` `1024×1024`, dalam `apps/web/public/textures/pbr-w3/`)

| ID Aset | Direktori Material (`pbr-w3/...`) | Deskripsi Permukaan | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-PBR-001` | `concrete-dam-lift-joints/` | Beton bendungan dengan garis sambungan cor horizontal `6 m` & lubang form-tie | `SubAReservoirDam.tsx:258–280` (`comp-dam`) |
| `W3-PBR-002` | `concrete-spillway-troweled/` | Beton silica-fume licin tahan abrasi aliran kecepatan tinggi pada pelimpah | `SubAReservoirDam.tsx:432–441` (`comp-spillway`) |
| `W3-PBR-003` | `copper-oxidized-patina-ground/` | Anyaman tembaga pentanahan teroksidasi halus untuk grid grounding gardu induk | `SubEElectrical.tsx` (`comp-switchyard` & `aux-neutral-grounding-cubicle`) |
| `W3-PBR-004` | `steel-painted-safety-yellow/` | Cat powder-coat kuning keselamatan industri `#F5B942` dengan goresan mikro | `Powerhouse.tsx:76–80,106–110` (handrail & girder crane) |
| `W3-PBR-005` | `steel-painted-fire-red/` | Enamel merah pemadam NFPA satin untuk tabung CO₂ & pipa sprinkler | `aux-generator-co2-fire-bank.glb`, `prop-transformer-fire-deluge-ring.glb` |
| `W3-PBR-006` | `epoxy-powerhouse-floor-coat/` | Lapisan lantai epoksi abu gelap tahan oli dengan bintik agregat anti-selip | `Powerhouse.tsx:66–75` (lantai generator & area laydown) |
| `W3-PBR-007` | `mineral-oil-translucent-amber/` | Permukaan minyak dielektrik trafo kuning keemasan jernih | `cutaway-gsu-transformer-tank.glb` |
| `W3-PBR-008` | `alpine-granite-abutment-rock/` | Strata batuan granit pegunungan terbelah realistis untuk dinding jurang bendungan | `SubAReservoirDam.tsx:219–221` (`valleyGeo` & `env-valley-gorge-terrain`) |

#### 29B. 4 Industrial Trim Sheets (`12 file`: `albedo.png`, `normal.png`, `orm.png` `2048×2048`, dalam `apps/web/public/textures/trim-sheets/`)

| ID Aset | Direktori Trim Sheet (`trim-sheets/...`) | Isi Strip Detail (Single Draw-Call Optimization) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-TRM-001` | `trim-bolts-flanges-rivets/` | Barisan baut segi enam, cincin gasket, sambungan las penstock, & pelat paku keling | Seluruh `hw-*`, `comp-penstock`, `comp-spiral-casing`, `comp-main-shaft` |
| `W3-TRM-002` | `trim-cabinet-louvers-hinges/` | Kisi ventilasi panel listrik, engsel pintu, tuas kunci, & indikator LED status | `comp-excitation-system`, `aux-control-room-scada-console`, `comp-switchyard` kiosk |
| `W3-TRM-003` | `trim-pipes-valves-insulation/` | Pita identitas pipa, sambungan jaket aluminium isolasi, & segel flens | `comp-cooling-system`, `aux-cooling-water-strainer-pumps`, `env-oil-lift-pump-skid` |
| `W3-TRM-004` | `trim-concrete-drainage-curbs/` | Sambungan dilatasi beton, parit drainase lantai, & strip tangga anti-selip | `Powerhouse.tsx`, `comp-dam` crest road, `comp-draft-tube-outlet` |

#### 29C. 12 Floating Normal-Map / Mesh Detail Decals (`apps/web/public/textures/normal-decals/`, PNG `512×512`)

| Range ID Aset | Daftar 12 File (`apps/web/public/textures/normal-decals/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W3-NDC-001` – `W3-NDC-006` | `ndec-weld-seam-bead.png`, `ndec-hex-bolt-circle-12.png`, `ndec-concrete-form-tie-holes.png`, `ndec-ventilation-louver-grill.png`, `ndec-inspection-manhole-hatch.png`, `ndec-drainage-floor-grate.png` | Penambahan detail geometris mikro tanpa menambah poligon pada `SubA`–`SubF` & `Powerhouse.tsx` |
| `W3-NDC-007` – `W3-NDC-012` | `ndec-expansion-joint-gap.png`, `ndec-oil-stain-drip-subtle.png`, `ndec-waterline-mineral-tide.png`, `ndec-cavitation-pitting-cluster.png`, `ndec-rust-streak-weeping.png`, `ndec-cable-gland-plate.png` | Detail weathering realistis pada garis muka air `comp-dam`, `comp-runner-blades` (Scenario D), & lantai trafo |

---

### KATEGORI 30: 36 Light-Mode / Print-Ready Component CAD Blueprints & 6 Subsystem 3-View Orthographic Plates (`42 file`)

> **Celah yang Ditutup:** Gelombang 1 hanya menghasilkan blueprint bertema gelap (`bp-comp-*.svg`). Untuk cetak praktikum kertas putih, buku ajar, dan proyektor terang, diperlukan **36 CAD blueprint latar putih standar ISO 128** serta **6 pelat gambar teknik ortografik 3-tampak** (Depan, Atas, Samping).

#### 30A. 36 Light-Mode / Print-Ready Component CAD Blueprints (`apps/web/public/images/blueprints-light/`)

| Range ID Aset | Pola Path (`apps/web/public/images/blueprints-light/bp-light-<componentId>.svg`) | Cakupan | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-BPL-001` – `W3-BPL-036` | `bp-light-comp-reservoir.svg` … `bp-light-comp-downstream-channel.svg` (lengkap 36/36 komponen kanonik dari `components.json`) | Tinta hitam & biru teknik ISO 128 di atas latar putih `#FFFFFF`, lengkap garis dimensi & tabel spesifikasi baseline | `ComponentInspector.tsx` (mode cetak `denryu-print-report.css` / unduh lembar teknik per komponen) |

#### 30B. 6 Subsystem 3-View Orthographic Projection Plates (`apps/web/public/images/orthographics/`)

| ID Aset | Target File Path | Tampak Gambar Teknik (`1200×850` SVG) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-ORT-001` | `apps/web/public/images/orthographics/ortho-sub-a-reservoir-dam-3view.svg` | Tampak Depan (`+Z`), Plan Atas (`+Y`), & Potongan Samping (`+X`) Subsistem A + skala meter | `OverviewPage.tsx:212–249`, `TechnicalLibraryPage.tsx` |
| `W3-ORT-002` | `apps/web/public/images/orthographics/ortho-sub-b-conveyance-3view.svg` | 3-Tampak Ortografik Headrace, Terowongan Tekan, Surge Tank & Penstock | `OverviewPage.tsx` & `TechnicalLibraryPage.tsx` |
| `W3-ORT-003` | `apps/web/public/images/orthographics/ortho-sub-c-turbine-3view.svg` | 3-Tampak Ortografik MIV, Volute, Stay/Guide Vanes, Runner Francis & Draft Tube | `OverviewPage.tsx` & `TechnicalLibraryPage.tsx` |
| `W3-ORT-004` | `apps/web/public/images/orthographics/ortho-sub-d-generator-3view.svg` | 3-Tampak Ortografik Poros, Bearing, Rotor 24-Kutub, Stator, AVR & Radiator | `OverviewPage.tsx` & `TechnicalLibraryPage.tsx` |
| `W3-ORT-005` | `apps/web/public/images/orthographics/ortho-sub-e-electrical-3view.svg` | 3-Tampak Ortografik Terminal, Busbar, Breaker, GSU, Switchyard & Menara 132 kV | `OverviewPage.tsx` & `TechnicalLibraryPage.tsx` |
| `W3-ORT-006` | `apps/web/public/images/orthographics/ortho-sub-f-discharge-3view.svg` | 3-Tampak Ortografik Draft Tube Outlet, Tailrace & Kanal Sungai Hilir | `OverviewPage.tsx` & `TechnicalLibraryPage.tsx` |

---

### KATEGORI 31: 36 Diagram Mode Kegagalan & Pemeliharaan Per Komponen + 8 Kartu Root-Cause `WarningCode` (`44 file`)

> **Celah yang Ditutup:** Melengkapi 8 ilustrasi kegagalan umum Gelombang 1 dengan cakupan **100% 36/36 komponen** tepat untuk tab `Failure & Maint.` di `ComponentInspector.tsx:320–344` serta **8 kartu diagnostik penyebab-akibat-mitigasi** yang dipetakan 1-ke-1 ke `WarningCode` di `crates/denryu-engine/src/types.rs:76–85`.

#### 31A. 36 Component Failure-Mode & Maintenance Diagnostic Diagrams (`apps/web/public/images/maintenance/`)

| Range ID Aset | Pola Path (`apps/web/public/images/maintenance/maint-<componentId>.svg`) | Konten Khusus | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-MNT-001` – `W3-MNT-006` | Subsistem A: `maint-comp-reservoir.svg` … `maint-comp-spillway.svg` (`6 file`) | Diagram visual titik kegagalan kritis & inspeksi berkala (sedimentasi, uplift/ASR, penyumbatan trash rack, seal pintu, kavitasi ogee) | `ComponentInspector.tsx:320–344` (`activeTab === 'maintenance'`) |
| `W3-MNT-007` – `W3-MNT-010` | Subsistem B: `maint-comp-headrace.svg` … `maint-comp-penstock.svg` (`4 file`) | Erosi lapisan terowongan, penyumbatan orifis surge tank, korosi plat & tekuk vakum penstock | `ComponentInspector.tsx:320–344` |
| `W3-MNT-011` – `W3-MNT-017` | Subsistem C: `maint-comp-main-inlet-valve.svg` … `maint-comp-draft-tube.svg` (`7 file`) | Kebocoran seal MIV, keausan bushing wicket gate, pitting kavitasi & retak fatik sudu Francis, vortex rope draft tube | `ComponentInspector.tsx:320–344` |
| `W3-MNT-018` – `W3-MNT-026` | Subsistem D: `maint-comp-main-shaft.svg` … `maint-comp-cooling-system.svg` (`9 file`) | Runout poros, Babbitt wiping bearing, eksentrisitas rotor, korona belitan stator, sikat karbon AVR, fouling radiator | `ComponentInspector.tsx:320–344` |
| `W3-MNT-027` – `W3-MNT-033` | Subsistem E: `maint-comp-generator-terminal.svg` … `maint-comp-electrical-grid.svg` (`7 file`) | Hotspot sambungan busbar, kebocoran SF₆ breaker, gas Buchholz & DGA trafo GSU, flashover isolator, galoping konduktor | `ComponentInspector.tsx:320–344` |
| `W3-MNT-034` – `W3-MNT-036` | Subsistem F: `maint-comp-draft-tube-outlet.svg` … `maint-comp-downstream-channel.svg` (`3 file`) | Gerusan pondasi outlet (scouring), kemacetan slot stoplog, pendangkalan tailrace | `ComponentInspector.tsx:320–344` |

#### 31B. 8 Simulator `WarningCode` Root-Cause & Operator Mitigation Cards (`apps/web/public/images/warnings-cards/`)

| ID Aset | Target File Path | `WarningCode` (`crates/denryu-engine/src/types.rs:76–85`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-WRN-001` | `apps/web/public/images/warnings-cards/warn-card-flow-constrained.svg` | `FLOW_CONSTRAINED_BY_GATE_OR_HEAD` | `GenerationSimulatorPage.tsx:154–190` (panel detail saat klik peringatan) |
| `W3-WRN-002` | `apps/web/public/images/warnings-cards/warn-card-low-head-limit.svg` | `LOW_HEAD_OPERATING_LIMIT` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-003` | `apps/web/public/images/warnings-cards/warn-card-high-head-limit.svg` | `HIGH_HEAD_STRUCTURAL_LIMIT` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-004` | `apps/web/public/images/warnings-cards/warn-card-cavitation-risk.svg` | `DEEP_PART_LOAD_CAVITATION_RISK` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-005` | `apps/web/public/images/warnings-cards/warn-card-load-deficit.svg` | `INSUFFICIENT_GENERATION_FOR_LOAD` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-006` | `apps/web/public/images/warnings-cards/warn-card-power-clamped.svg` | `POWER_CEILING_CLAMPED` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-007` | `apps/web/public/images/warnings-cards/warn-card-motoring-risk.svg` | `ZERO_FLOW_MOTORING_RISK` | `GenerationSimulatorPage.tsx:154–190` |
| `W3-WRN-008` | `apps/web/public/images/warnings-cards/warn-card-startup-unsync.svg` | `STARTUP_UNSYNCHRONIZED` | `GenerationSimulatorPage.tsx:154–190` |

---

### KATEGORI 32: Dataset Telemetri Siap Pakai (CSV Terhitung) & Paket Preset Eksperimen/Kamera (JSON) (`24 file`)

> **Celah yang Ditutup:** Memberikan data numerik presisi tinggi (dihitung deterministik mengikuti `crates/denryu-engine/src/simulation/mod.rs`) bagi mahasiswa untuk dianalisis di Excel/Python/MATLAB, serta 6 tantangan praktikum bonus & 6 jalur tur kamera/tema tanpa mengubah folder `data/` inti.

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **32A. 6 Scenario Telemetry Time-Series CSVs** | `W3-DAT-001` – `W3-DAT-006` | `docs/media/datasets/telemetry-scenario-{a-normal,b-reduced-flow,c-reduced-head,d-degraded-eff,e-high-load,f-fixed-manual}.csv` (`60 s`, 1 Hz, 18 kolom `SimulationOutput`) | Unduhan data praktikum di `TechnicalLibraryPage.tsx` & `EngineeringInsightsPage.tsx` |
| **32B. 4 Sensitivity Sweep Reference CSVs** | `W3-DAT-007` – `W3-DAT-010` | `docs/media/datasets/sweep-{net-head,flow-rate,guide-vane,load-dispatch}.csv` (101 titik deterministik) | `EngineeringInsightsPage.tsx` (referensi offline saat FastAPI tidak terhubung) |
| **32C. 1 Hill Chart Matrix CSV & 1 36-Component BOM CSV** | `W3-DAT-011` – `W3-DAT-012` | `docs/media/datasets/francis-hill-chart-matrix-hq.csv`, `docs/media/datasets/denryu-36-components-bom.csv` | Analisis kurva 3D Python/MATLAB & lembar referensi teknis spreadsheet |
| **32D. 6 Bonus Classroom Challenge Scenario JSONs** | `W3-DAT-013` – `W3-DAT-018` | `apps/web/public/data-packs/`: `challenge-01-monsoon-115m-ceiling.json`, `challenge-02-drought-22m-floor.json`, `challenge-03-deep-vortex-18m3s.json`, `challenge-04-motoring-interlock-drill.json`, `challenge-05-cold-startup-sync.json`, `challenge-06-60hz-grid-comparison.json` | Ekstensi preset latihan di `ControlDeck.tsx` (opsi impor skenario tambahan) |
| **32E. 6 Camera Tour & Theme Preset JSONs** | `W3-DAT-019` – `W3-DAT-024` | `apps/web/public/data-packs/`: `tour-full-plant-cinematic.json`, `tour-francis-macro-orbit.json`, `tour-water-drop-pov.json`, `tour-electrical-bus-to-grid.json`, `theme-classroom-projector-preset.json`, `theme-wcag-colorblind-preset.json` | `PlantScene.tsx` (`CameraRig`) & `uiStore.ts` (preset tampilan otomatis & kios) |

---

### KATEGORI 33: 24 Diagram Fisika & Rekayasa Hidrolik-Elektrik Tingkat Universitas (`24 file` `.svg`)

*Direktori: `apps/web/public/images/physics-deep/` (`900×460` SVG presisi teknik, bertema lab gelap DENRYU).*

| ID Aset | Target File Path | Topik Rekayasa Mendalam | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-PHY-001` | `apps/web/public/images/physics-deep/phys-bernoulli-energy-grade-line.svg` | Garis Energi Total (TEL) vs Garis Gradien Hidrolik (HGL) dari waduk ke tailrace | `EnergyJourneyPage` Stage 03 & `TechnicalLibraryPage` |
| `W3-PHY-002` | `apps/web/public/images/physics-deep/phys-joukowsky-water-hammer-wave.svg` | 4 fase gelombang akustik water hammer $T = 2L/a$ dengan vs tanpa surge tank | `ComponentInspector` (`comp-surge-tank`, `comp-penstock`) |
| `W3-PHY-003` | `apps/web/public/images/physics-deep/phys-specific-speed-ns-gallery.svg` | Evolusi profil runner menurut Kecepatan Spesifik $N_s$ (Pelton → Francis → Kaplan) | `ComponentInspector` (`comp-runner`) & `TechnicalLibraryPage` |
| `W3-PHY-004` | `apps/web/public/images/physics-deep/phys-thoma-cavitation-sigma-curve.svg` | Bilangan kavitasi Thoma $\sigma_p$ vs $\sigma_c$ menjelaskan elevasi submergence runner | `ComponentInspector` (`comp-runner`, `comp-draft-tube`) |
| `W3-PHY-005` | `apps/web/public/images/physics-deep/phys-francis-blade-pressure-cp.svg` | Distribusi koefisien tekanan $C_p$ sisi tekan vs sisi isap sudu hidrofoil Francis | `ComponentInspector` (`comp-runner-blades` tab `Principle`) |
| `W3-PHY-006` | `apps/web/public/images/physics-deep/phys-kingsbury-oil-wedge-reynolds.svg` | Mekanika film baji oli hidrodinamis Reynolds pada bantalan aksial tilting-pad | `ComponentInspector` (`comp-bearings` tab `Principle`) |
| `W3-PHY-007` | `apps/web/public/images/physics-deep/phys-synchronous-phasor-diagram.svg` | Diagram fasor generator sinkron $\vec{E}_f = \vec{V}_t + j I_a X_s$ & sudut daya $\delta$ | `ComponentInspector` (`comp-stator-winding`, `comp-excitation-system`) |
| `W3-PHY-008` | `apps/web/public/images/physics-deep/phys-capability-curve-pq-mva.svg` | Kurva Kapabilitas P-Q Generator 60 MVA (batas stator, medan rotor, & under-excitation) | `EngineeringInsightsPage` & `TechnicalLibraryPage` |
| `W3-PHY-009` | `apps/web/public/images/physics-deep/phys-avr-pid-control-loop.svg` | Diagram blok kendali tertutup PID pada Automatic Voltage Regulator (AVR) thyristor | `ComponentInspector` (`comp-excitation-system`) |
| `W3-PHY-010` | `apps/web/public/images/physics-deep/phys-governor-droop-frequency.svg` | Karakteristik speed-droop $R = 4\%$ governor & pembagian beban frekuensi jaringan 50 Hz | `ComponentInspector` (`comp-guide-vanes`) & `GenerationSimulatorPage` |
| `W3-PHY-011` | `apps/web/public/images/physics-deep/phys-transformer-delta-wye-vector.svg` | Grup vektor trafo 11 kV Delta → 132 kV Wye (`Yd11`, pergeseran fasa 30°) | `ComponentInspector` (`comp-step-up-transformer`) |
| `W3-PHY-012` | `apps/web/public/images/physics-deep/phys-protection-relay-zones.svg` | Zona proteksi tumpang-tindih ANSI/IEEE (`87G`, `87T`, `32` Reverse Power, `59/27`, `21`) | `ComponentInspector` (`comp-circuit-breaker`, `comp-switchyard`) |
| `W3-PHY-013` | `apps/web/public/images/physics-deep/phys-synchronizing-check-conditions.svg` | 4 syarat wajib penutupan breaker sinkron ($\Delta V, \Delta f, \Delta\theta$, urutan fasa) | `ComponentInspector` (`comp-circuit-breaker`) & `Startup` |
| `W3-PHY-014` | `apps/web/public/images/physics-deep/phys-isolated-phase-bus-eddy.svg` | Arus induksi selubung aluminium IPB peniadakan medan magnet & pencegah hubung singkat | `ComponentInspector` (`comp-busbar`) |
| `W3-PHY-015` | `apps/web/public/images/physics-deep/phys-dam-hydrostatic-uplift-fbd.svg` | Diagram Benda Bebas (FBD) bendungan gravitasi: tekanan hidrostatik, berat, & gaya angkat | `ComponentInspector` (`comp-dam`) & Stage 01 |
| `W3-PHY-016` | `apps/web/public/images/physics-deep/phys-spillway-ogee-hydraulic-jump.svg` | Transisi aliran superkritis ($Fr_1 > 1$) ke subkritis ($Fr_2 < 1$) di kolam olak spillway | `ComponentInspector` (`comp-spillway`) |
| `W3-PHY-017` | `apps/web/public/images/physics-deep/phys-darcy-weisbach-moody-penstock.svg` | Optimasi diameter pipa pesat: rugi gesekan Darcy-Weisbach vs biaya baja penstock | `ComponentInspector` (`comp-penstock`) |
| `W3-PHY-018` | `apps/web/public/images/physics-deep/phys-generator-closed-air-cooling-loop.svg` | Sirkulasi udara tertutup melalui kipas rotor → saluran stator → 5 radiator air-udara | `ComponentInspector` (`comp-cooling-system`, `comp-generator-housing`) |
| `W3-PHY-019` | `apps/web/public/images/physics-deep/phys-rotor-stator-interaction-rsi.svg` | Interferensi harmonik 15 sudu vs 20 wicket gate (bukti matematis bebas resonansi RSI) | `ComponentInspector` (`comp-runner-blades`, `comp-guide-vanes`) |
| `W3-PHY-020` | `apps/web/public/images/physics-deep/phys-black-start-restoration-sequence.svg` | Urutan pemulihan jaringan listrik total (Black Start) menggunakan PLTA konvensional | `TechnicalLibraryPage` & `OverviewPage` |
| `W3-PHY-021` | `apps/web/public/images/physics-deep/phys-annual-flow-duration-curve.svg` | Kurva Durasi Debit (Flow-Duration Curve) hidrologi & estimasi kapasitas tahunan (GWh) | `EngineeringInsightsPage` & `TechnicalLibraryPage` |
| `W3-PHY-022` | `apps/web/public/images/physics-deep/phys-50hz-vs-60hz-pole-speed-table.svg` | Matriks visual perbandingan kecepatan sinkron $n_s = 120f/N_p$ untuk 50 Hz vs 60 Hz | `TechnicalLibraryPage` (`eq-sync-speed`) |
| `W3-PHY-023` | `apps/web/public/images/physics-deep/phys-cumulative-energy-integration.svg` | Ilustrasi integrasi energi kumulatif $E(t) = \int P_e(\tau)\,d\tau$ (`SimulationEngine::step`) | `GenerationSimulatorPage.tsx:142–150` (tooltip `Cum. Delivered`) |
| `W3-PHY-024` | `apps/web/public/images/physics-deep/phys-mass-conservation-water-cycle.svg` | Bukti visual konservasi massa air 100% ($Q_\text{in} = Q_\text{out}$, nol konsumsi air) | `EnergyJourneyPage` Stage 09 & `OverviewPage` |

---

### KATEGORI 34: Ekspansi Lokalisasi Multi-Bahasa (`ja` + `es`), 36 Audio Brief Komponen & 12 Walkthrough Skenario (`84 file`)

> **Celah yang Ditutup:** Melengkapi paket Inggris + Indonesia Gelombang 1 & 2 dengan bahasa **Jepang (`ja` — sesuai asal nama `DENRYU / 電流`)** dan **Spanyol (`es`)**, plus **36 narasi singkat individual untuk setiap komponen** di `ComponentInspector` serta **12 pengantar audio Skenario A–F (EN + ID)** di `ControlDeck`.

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **34A. 9 Japanese Stage Voiceovers (`.mp3`)** | `W3-I18N-001` – `W3-I18N-009` | `apps/web/public/audio/voiceover/ja/vo-stage-01..09-*.mp3` (`9 file`) | `EnergyJourneyPage.tsx` (pemilih bahasa audio `JA`) |
| **34B. 9 Japanese WebVTT Captions (`.vtt`)** | `W3-I18N-010` – `W3-I18N-018` | `apps/web/public/audio/captions/ja/stage-01..09-*.vtt` (`9 file`) | `EnergyJourneyPage.tsx` (`<track srclang="ja">`) |
| **34C. 9 Spanish Stage Voiceovers (`.mp3`)** | `W3-I18N-019` – `W3-I18N-027` | `apps/web/public/audio/voiceover/es/vo-stage-01..09-*.mp3` (`9 file`) | `EnergyJourneyPage.tsx` (pemilih bahasa audio `ES`) |
| **34D. 9 Spanish WebVTT Captions (`.vtt`)** | `W3-I18N-028` – `W3-I18N-036` | `apps/web/public/audio/captions/es/stage-01..09-*.vtt` (`9 file`) | `EnergyJourneyPage.tsx` (`<track srclang="es">`) |
| **34E. 36 Individual Component Audio Briefs (`.mp3`)** | `W3-CMPV-001` – `W3-CMPV-036` | `apps/web/public/audio/components/en/audio-comp-reservoir.mp3` … `audio-comp-downstream-channel.mp3` (`36 file`, ~10–15 s per komponen) | `ComponentInspector.tsx:63–81` (tombol *"Listen to Component Brief"* di header inspector!) |
| **34F. 12 Bilingual Scenario A–F Walkthrough Briefs (`.mp3`)** | `W3-SCNV-001` – `W3-SCNV-012` | `apps/web/public/audio/scenarios/en/vo-scenario-{a..f}.mp3` (`6`) & `apps/web/public/audio/scenarios/id/vo-scenario-{a..f}.mp3` (`6`) | `ControlDeck.tsx:148–164` (narasi otomatis/opsional saat memilih preset Skenario A–F) |

---

### KATEGORI 35: 8 Multi-Layer Dynamic Crossfade Acoustic Stems & 10 Accessibility Data-Sonification Cues (`18 file` `.ogg` Opus 48 kHz)

#### 35A. 8 Dynamic Crossfade Acoustic Stems (`apps/web/public/audio/stems/`)

| ID Aset | Target File Path | Fungsi Pencampuran Web Audio API | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W3-STM-001` | `apps/web/public/audio/stems/stem-water-low-flow-20m3s.ogg` | Stem aliran air lembut untuk crossfade debit rendah (`0–30 m³/s`) | Audio engine simulator (`output.actualFlowRateM3s`) |
| `W3-STM-002` | `apps/web/public/audio/stems/stem-water-nominal-60m3s.ogg` | Stem aliran penuh stabil (`30–65 m³/s`) | Audio engine simulator |
| `W3-STM-003` | `apps/web/public/audio/stems/stem-water-overload-75m3s.ogg` | Stem tekanan tinggi & turbulensi penuh (`> 65 m³/s`) | Audio engine simulator |
| `W3-STM-004` | `apps/web/public/audio/stems/stem-rotor-subharmonic-50rpm.ogg` | Layer putaran rendah fase awal startup (`< 100 rpm`) | Audio engine simulator (`output.rotationalSpeedRpm`) |
| `W3-STM-005` | `apps/web/public/audio/stems/stem-rotor-mid-150rpm.ogg` | Layer transisi putaran menengah (`100–220 rpm`) | Audio engine simulator |
| `W3-STM-006` | `apps/web/public/audio/stems/stem-rotor-sync-250rpm.ogg` | Layer sinkron `250 rpm` terkunci (BPF 15-sudu = `62.5 Hz`) | Audio engine simulator |
| `W3-STM-007` | `apps/web/public/audio/stems/stem-vortex-rope-throb-1hz.ogg` | Denyut tekanan rendah ~`1.2 Hz` (frekuensi Rheingans vortex rope di draft tube) | Audio engine (`DEEP_PART_LOAD_CAVITATION_RISK`) |
| `W3-STM-008` | `apps/web/public/audio/stems/stem-cooling-fans-radiator.ogg` | Deru kipas radiator pendingin diskalakan oleh `output.generatorLossW` | Audio engine (`SubDGenerator` & `SubEElectrical`) |

#### 35B. 10 Accessibility Data-Sonification & Guided Feedback Cues (`apps/web/public/audio/sonification/`)

| Range ID Aset | Daftar 10 File (`apps/web/public/audio/sonification/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W3-SON-001` – `W3-SON-005` | `sonify-bep-sweetspot-lock.ogg`, `sonify-head-pitch-low.ogg`, `sonify-head-pitch-high.ogg`, `sonify-efficiency-drop-cue.ogg`, `sonify-sync-phase-match.ogg` | `GenerationSimulatorPage` & `ControlDeck` (umpan balik sonifikasi non-visual WCAG) |
| `W3-SON-006` – `W3-SON-010` | `sonify-journey-complete-fanfare.ogg`, `sonify-parity-pass-chime.ogg`, `sonify-quiz-correct.ogg`, `sonify-quiz-review.ogg`, `sonify-section-cut-slide.ogg` | `EnergyJourneyPage` (Stage 09), `EngineeringInsightsPage` (parity pass), `AnatomyToolbar` (`Section Cut`) |

---

### KATEGORI 36: 8 Frame Caustics Bawah Air, 6 Procedural Shader Noise Maps & 6 Baked Ground/Pit AO Maps (`20 file` `.png`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **36A. 8 Underwater Caustics Sequence Frames** | `W3-CAU-001` – `W3-CAU-008` | `apps/web/public/textures/caustics/caustics-frame-01.png` … `caustics-frame-08.png` (`512×512` seamless looping light-refraction sequence) | Proyeksi optik bawah air di `SubAReservoirDam.tsx` (sisi hulu bendungan & intake) & `SubFDischarge.tsx` (dasar tailrace) |
| **36B. 6 Procedural Shader Noise Maps** | `W3-NOS-001` – `W3-NOS-006` | `apps/web/public/textures/procedural/`: `noise-perlin-fbm-512.png`, `noise-voronoi-worley-512.png`, `noise-curl-vector-rg-512.png`, `noise-blue-dither-256.png`, `noise-anisotropic-radial-512.png`, `noise-spark-corona-arc-512.png` | Input sampler untuk shader GLSL (`denryu-water-surface`, `denryu-cavitation-vortex`, eliminasi color-banding dark-lab dengan blue noise!) |
| **36C. 6 Baked Ground & Pit Contact AO Maps** | `W3-BAO-001` – `W3-BAO-006` | `apps/web/public/textures/shadows/`: `ao-ground-powerhouse-footprint.png`, `ao-ground-dam-toe-spillway.png`, `ao-ground-gsu-transformer-bund.png`, `ao-ground-switchyard-yard.png`, `ao-ground-transmission-towers.png`, `ao-pit-generator-floor-ring.png` (`1024×1024`) | `PlantScene.tsx` (`CutawayPlinth` L105–127) & `Powerhouse.tsx` (menambah kedalaman bayangan kontak tanpa biaya shadow-map GPU tambahan!) |

---

### KATEGORI 37: Ekspansi Design System UI — Variable Badges, Ribbons, Scenario Strips, Skeletons & Sertifikat (`36 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **37A. 12 Simulation Variable Micro-Badges** | `W3-VAR-001` – `W3-VAR-012` | `apps/web/public/icons/variables/`: `var-net-head-h.svg`, `var-flow-rate-q.svg`, `var-wicket-gate-ugv.svg`, `var-hydraulic-power-ph.svg`, `var-mech-power-pm.svg`, `var-elec-power-pe.svg`, `var-delivered-power-pdel.svg`, `var-shaft-torque-t.svg`, `var-sync-speed-ns.svg`, `var-efficiency-eta.svg`, `var-cumulative-energy-mwh.svg`, `var-grid-frequency-hz.svg` | `GenerationSimulatorPage.tsx:91–151`, `EnergyJourneyPage.tsx:169–190`, `ComponentInspector.tsx:136–145`, `TechnicalLibraryPage.tsx:162–188` |
| **37B. 6 Subsystem Header Ribbons** | `W3-RIB-001` – `W3-RIB-006` | `apps/web/public/images/ribbons/ribbon-sub-{a-reservoir,b-conveyance,c-turbine,d-generator,e-electrical,f-discharge}.svg` | `ComponentInspector.tsx:63–81` & `OverviewPage.tsx:212–249` |
| **37C. 6 Scenario Detailed Telemetry Strip Cards** | `W3-SCD-001` – `W3-SCD-006` | `apps/web/public/images/scenarios-detail/detail-scenario-{a-normal,b-reduced-flow,c-reduced-head,d-degraded-eff,e-high-load,f-fixed-manual}.svg` (memuat angka exact Rust tests `simulation/mod.rs:479–625`!) | `EngineeringInsightsPage.tsx:313–388` & `ControlDeck.tsx` (tooltip hover preset) |
| **37D. 6 Responsive Loading Skeleton SVGs** | `W3-SKL-001` – `W3-SKL-006` | `apps/web/public/images/skeletons/`: `skel-3d-viewport.svg`, `skel-inspector-panel.svg`, `skel-simulator-kpi-grid.svg`, `skel-recharts-2x2.svg`, `skel-insights-matrix.svg`, `skel-library-cards.svg` | `OverviewPage.tsx:44`, `GenerationSimulatorPage.tsx:84–87`, `EngineeringInsightsPage.tsx:168–171` (`<Suspense>` / WASM loading) |
| **37E. 6 Completion Certificates & Extended Brand Assets** | `W3-BRD-001` – `W3-BRD-006` | `apps/web/public/images/brand-ext/`: `cert-energy-journey-completion-en.svg`, `cert-energy-journey-completion-id.svg`, `denryu-monogram-seal-embossed.svg`, `denryu-logo-vertical-light.svg`, `denryu-email-newsletter-header.png` (`600×200`), `denryu-favicon-dark-adaptive.svg` | `EnergyJourneyPage.tsx:234–256` (hadiah sertifikat cetak saat menuntaskan Stage 09!), header email/dokumen & adaptive browser tab |

---

### KATEGORI 38: 9 Individual Energy Journey Stage Animated Micro-Loops & 6 Scenario A–F Animated Clips (`30 file`)

> **Celah yang Ditutup:** Gelombang 1 hanya memiliki 1 video gabungan 9 tahap (`demo-energy-journey-9stages.webm`). Kategori 38 memecahnya menjadi **9 loop mikro per tahap** dan **6 klip animasi khusus Skenario A–F** agar dosen dapat menyematkan tiap tahap/skenario secara terpisah di PowerPoint, LMS (Moodle/Canvas), Notion, atau dokumentasi web.

| Kelompok | Range ID Aset | Daftar File (`docs/media/...`) | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **38A. 9 Individual Stage Micro-Loops (`18 file`)** | `W3-STL-001` – `W3-STL-018` | `docs/media/stage-loops/loop-stage-01-water-storage.{webm,gif}` … `loop-stage-09-water-discharge.{webm,gif}` (mengikuti tepat `cameraPresetKey` & `highlightedComponentIds` dari `stages.json`) | Embed slide kuliah, LMS, pratinjau stage di `EnergyJourneyPage` |
| **38B. 6 Scenario A–F Animated Clips (`12 file`)** | `W3-SCL-001` – `W3-SCL-012` | `docs/media/scenario-loops/loop-scenario-{a-normal,b-reduced-flow,c-reduced-head,d-degraded-eff,e-high-load,f-fixed-manual}.{webm,gif}` | Pratinjau visual perilaku Skenario A–F di dokumentasi & modul praktikum |

---

### KATEGORI 39: Paket Kurikulum Lanjutan — Buku Panduan Dosen, 4 Modul Lab PDF, 6 Poster Dinding A3 & 4 Kit Cetak 3D Mekanis (`16 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **39A. 2 Educator Instructor Manuals (`.pdf`)** | `W3-CUR-001` – `W3-CUR-002` | `docs/media/curriculum/manuals/denryu-educator-teaching-guide-en.pdf`, `docs/media/curriculum/manuals/denryu-panduan-pengajar-dosen-id.pdf` (silabus lengkap, rubrik penilaian, & kunci jawaban 10 kuis) | Paket unduhan dosen (Persona P4) |
| **39B. 4 Hands-On Laboratory Experiment Modules (`.pdf`)** | `W3-CUR-003` – `W3-CUR-006` | `docs/media/curriculum/manuals/`: `lab-01-plant-anatomy-scavenger-hunt.pdf`, `lab-02-francis-bep-and-cavitation-envelope.pdf`, `lab-03-head-drop-and-orifice-scaling.pdf`, `lab-04-synchronous-speed-torque-and-dispatch.pdf` | 4 pertemuan praktikum lab Teknik Mesin / Elektro / Energi Terbarukan |
| **39C. 6 Printable A3 Wall Reference Charts (`.pdf`)** | `W3-CUR-007` – `W3-CUR-012` | `docs/media/curriculum/wall-charts/`: `wallchart-a3-governing-equations-si.pdf`, `wallchart-a3-36-component-relationship-network.pdf`, `wallchart-a3-francis-hill-chart-and-velocity-triangles.pdf`, `wallchart-a3-electrical-single-line-and-protection.pdf`, `wallchart-a3-sankey-energy-balance-scenarios.pdf`, `wallchart-a3-turbine-types-pelton-francis-kaplan.pdf` | Poster referensi dinding ruang kelas & lab konversi energi |
| **39D. 4 Working 3D-Printable Mechanical Classroom Kit STLs (`.stl`)** | `W3-CUR-013` – `W3-CUR-016` | `docs/media/3d-print/kit/`: `print-kit-wicket-gate-ring-base.stl`, `print-kit-wicket-vane-single-x20.stl` (cetak 20× menjadi mekanisme wicket gate putar tangan!), `print-kit-pelton-wheel-1-20.stl`, `print-kit-kaplan-propeller-1-20.stl` | Melengkapi 1:20 Francis Runner Gelombang 2 menjadi set lengkap alat peraga fisik 3 jenis turbin + mekanisme wicket gate! |

---

### KATEGORI 40: Publikasi Akademik (IEEE Vector Figures), Social Carousels, Visual Regression Baselines & Exhibition Graphics (`24 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **40A. 6 IEEE / Journal Publication Figures (`.svg` latar putih 2-kolom)** | `W3-PUB-001` – `W3-PUB-006` | `docs/media/publishing/`: `fig-01-denryu-digital-twin-architecture.svg`, `fig-02-francis-36-component-taxonomy.svg`, `fig-03-deterministic-physics-validation-parity.svg`, `fig-04-scenario-a-to-f-benchmark-comparison.svg`, `fig-05-webgl-lod-to-2d-fallback-pipeline.svg`, `fig-06-9-stage-energy-conversion-chain.svg` | Publikasi paper konferensi / jurnal pendidikan teknik (IEEE / Elsevier / ASEE) |
| **40B. 6 Social / App-Directory Showcase Carousel Cards (`.png`)** | `W3-PUB-007` – `W3-PUB-012` | `docs/media/publishing/`: `carousel-01-hero-digital-twin.png`, `carousel-02-deconstruct-36-parts.png`, `carousel-03-francis-5-inspection-modes.png`, `carousel-04-9-stage-energy-journey.png`, `carousel-05-rust-wasm-physics-simulator.png`, `carousel-06-open-source-educator-kit.png` (`1080×1350`) | Promosi open-source, LinkedIn/GitHub Showcase, & katalog aplikasi edukasi |
| **40C. 6 Playwright Route Visual Regression Golden Baselines (`.png` `1440×900`)** | `W3-PUB-013` – `W3-PUB-018` | `docs/media/baselines/`: `baseline-01-overview.png`, `baseline-02-anatomy.png`, `baseline-03-journey.png`, `baseline-04-simulator.png`, `baseline-05-insights.png`, `baseline-06-library.png` | Acuan visual diff regression QA untuk seluruh 6 rute utama (`TEST_PLAN.md`) |
| **40D. 6 Repository, Release & Museum Placard Graphics** | `W3-PUB-019` – `W3-PUB-024` | `docs/media/publishing/`: `badge-tech-stack-strip.svg`, `badge-physics-verified-50mw.svg`, `badge-wcag-aa-offline-ready.svg`, `github-issue-bug-visual-guide.svg`, `changelog-banner-wave3.png` (`1280×360`), `museum-exhibit-plaque-spec-sheet.svg` | `README.md`, GitHub Issues/Releases, & plakat dinding instalasi museum |

---

## 4. Matriks Pemasangan Cepat Berdasarkan Modul Codebase

| Modul Codebase DENRYU | Aset Gelombang 3 yang Dipasang di Sana |
| --- | --- |
| `apps/web/src/components-3d/effects/FlowVisualizers.tsx` | 8 mesh 3D VFX (`W3-3D-029..036`), 6 procedural noise maps (`W3-NOS-001..006`), 8 underwater caustics frames (`W3-CAU-001..008`) |
| `apps/web/src/components-3d/subsystems/SubA`..`SubF` | 6 scenario 3D state meshes (`W3-3D-001..006`), 12 micro-detail hardware `.glb` (`W3-3D-007..018`), 14 rigged glTF animations (`W3-ANM-001..014`), 8 PBR materials (`W3-PBR-001..008`), 4 trim sheets (`W3-TRM-001..004`), 12 normal decals (`W3-NDC-001..012`) |
| `apps/web/src/components-3d/Powerhouse.tsx` & `PlantScene.tsx` | 10 human-scale & industrial realism props (`W3-3D-019..028`), 6 baked ground/pit AO maps (`W3-BAO-001..006`), 6 camera/theme preset JSONs (`W3-DAT-019..024`) |
| `apps/web/src/features/plant-anatomy/ComponentInspector.tsx` | 36 light-mode print CAD blueprints (`W3-BPL-001..036`), 36 component failure/maintenance diagrams (`W3-MNT-001..036`), 36 component audio briefs (`W3-CMPV-001..036`), 6 subsystem header ribbons (`W3-RIB-001..006`), deep physics diagrams (`W3-PHY-*`) |
| `apps/web/src/features/simulator/GenerationSimulatorPage.tsx` & `ControlDeck.tsx` | 8 `WarningCode` root-cause cards (`W3-WRN-001..008`), 12 variable micro-badges (`W3-VAR-001..012`), 6 scenario detail strips (`W3-SCD-001..006`), 12 bilingual scenario audio walkthroughs (`W3-SCNV-001..012`), 6 bonus challenge JSONs (`W3-DAT-013..018`), 8 dynamic audio stems (`W3-STM-001..008`), 10 sonification cues (`W3-SON-001..010`), loading skeletons (`W3-SKL-003..004`) |
| `apps/web/src/features/energy-journey/EnergyJourneyPage.tsx` | 18 JA voiceovers/VTT + 18 ES voiceovers/VTT (`W3-I18N-001..036`), 2 completion certificates EN/ID (`W3-BRD-001..002`), 9 individual stage animated loops (`W3-STL-001..018`), `sonify-journey-complete-fanfare.ogg` |
| `apps/web/src/features/overview/OverviewPage.tsx` & `TechnicalLibraryPage.tsx` | 6 hydro archetype mini-dioramas (`W3-3D-037..042`), 6 subsystem 3-view orthographic plates (`W3-ORT-001..006`), 24 deep physics diagrams (`W3-PHY-001..024`), 12 physics CSV datasets (`W3-DAT-001..012`), loading skeletons (`W3-SKL-001,006`) |
| `apps/web/src/features/insights/EngineeringInsightsPage.tsx` | 6 scenario detail telemetry strips (`W3-SCD-001..006`), 4 sensitivity sweep CSVs (`W3-DAT-007..010`), `phys-capability-curve-pq-mva.svg`, `phys-annual-flow-duration-curve.svg`, `sonify-parity-pass-chime.ogg`, `skel-insights-matrix.svg` |
| `docs/media/` (Kurikulum, Akademik, Museum & QA) | 30 stage/scenario video loops (`Kat. 38`), 16 manuals/labs/A3 wallcharts/working STL kit (`Kat. 39`), 24 IEEE figures, carousels, Playwright baselines & repo graphics (`Kat. 40`) |

---

## 5. Urutan Prioritas Produksi Gelombang 3 (`W3-P0` → `W3-P3`)

1. **`W3-P0` (Dampak Langsung ke UX 3D, Diagnostik 36 Komponen & Cetak Kelas — `136 file`):**
   - `Kat. 27A, 27D` (`14`): 6 Scenario 3D State Meshes + 8 Dynamic Flow/EM VFX Meshes.
   - `Kat. 30A, 30B` (`42`): 36 Light-Mode Print Blueprints + 6 Subsystem 3-View Orthographic Plates.
   - `Kat. 31A, 31B` (`44`): 36 Component Failure/Maintenance Diagrams + 8 `WarningCode` Root-Cause Cards.
   - `Kat. 36B, 36C` (`12`): 6 Procedural Noise Maps + 6 Baked Ground/Pit AO Shadow Maps.
   - `Kat. 37A, 37C, 37D` (`24`): 12 Simulation Variable Badges + 6 Scenario Detail Strips + 6 Loading Skeletons.
2. **`W3-P1` (Animasi glTF Ter-Rig, Hardware Detail, Trim Sheets, Caustics & Fisika Lanjutan — `134 file`):**
   - `Kat. 27B, 27C, 27E` (`28`): 12 Hardware Detail + 10 Realism Props + 6 Hydro Archetype Dioramas.
   - `Kat. 28` (`14`): 14 Keyframed glTF 2.0 Embedded Animation `.glb`s.
   - `Kat. 29` (`48`): 8 PBR Sets (`24`) + 4 Industrial Trim Sheets (`12`) + 12 Normal Decals (`12`).
   - `Kat. 33` (`24`): 24 Deep University Physics Diagrams.
   - `Kat. 36A` (`8`): 8 Seamless Underwater Caustics Frames.
   - `Kat. 37B, 37E` (`12`): 6 Subsystem Ribbons + 6 Certificates & Brand Ext.
3. **`W3-P2` (Ekspansi Multi-Bahasa JA/ES, 36 Audio Komponen, Dynamic Stems & Dataset CSV/JSON — `126 file`):**
   - `Kat. 32` (`24`): 12 Pre-Computed Physics CSVs + 12 Challenge/Camera/Theme Preset JSONs.
   - `Kat. 34` (`84`): JA/ES Stage Audio & WebVTT (`36`) + 36 Component Audio Briefs + 12 Bilingual Scenario Walkthroughs.
   - `Kat. 35` (`18`): 8 Dynamic Acoustic Crossfade Stems + 10 Data-Sonification Cues.
4. **`W3-P3` (Klip Video Per Tahap/Skenario, Buku Panduan Dosen, Kit Cetak 3D Mekanis & Publikasi IEEE/QA — `70 file`):**
   - `Kat. 38` (`30`): 9 Stage Micro-Loops (`.webm`+`.gif`) + 6 Scenario Clips (`.webm`+`.gif`).
   - `Kat. 39` (`16`): 2 Educator Manuals + 4 Lab Modules + 6 A3 Wall Charts + 4 Working 3D-Print Kit STLs.
   - `Kat. 40` (`24`): 6 IEEE Publication Figures + 6 Carousels + 6 Route Visual Baselines + 6 Repo/Exhibition Graphics.

---

## 6. Checklist Validasi Kualitas Sebelum Pemasangan

- [ ] **Zero-Overlap Audit:** Seluruh 466 path file Gelombang 3 diverifikasi 0% tabrakan terhadap 467 file Gelombang 1 + 484 file Gelombang 2 (total gabungan tepat `1.417` file).
- [ ] **glTF & Keyframe Animation Validation:** 42 `.glb` statis + 14 `.glb` teranimasi lolos skema glTF 2.0, sumbu `+Y Up / +X Downstream`, `1 unit = 1 m`, dan setiap `anim-*.glb` memiliki minimal 1 `animations[]` clip valid.
- [ ] **Physics CSV Numerical Parity:** Seluruh 12 CSV di `Kat. 32` dihitung deterministik dengan paritas `< 1e-5` terhadap `crates/denryu-engine/src/simulation/mod.rs`.
- [ ] **SVG/XML & Print Fidelity:** Seluruh SVG valid XML, light-mode blueprints kontras cetak tajam di kertas putih, dan seluruh PDF lolos validasi header/EOF.
- [ ] **Audio & Multi-Language Sync:** Seluruh `.ogg` Opus 48 kHz & `.mp3` `-16 LUFS` bebas clipping, dan seluruh `.vtt` (`ja` + `es`) valid sintaks W3C WebVTT.
- [ ] **License & Source Code Boundary:** Seluruh aset baru dicatat di `assets/ASSET_LICENSE_LOG.md` saat diproduksi, dan kode sumber aplikasi tetap 100% tidak tersentuh.
