# DENRYU — Katalog Ekspansi Aset Gelombang 6 (Ultimate Ecosystem Expansion) & Petunjuk Pemasangan Lengkap

> **Dokumen ini adalah panduan ekspansi Gelombang 6 (Wave 6 — Ultimate Ecosystem Expansion)** yang memetakan **540 file aset tambahan baru** lintas **16 kategori baru (Kategori 69 – Kategori 84)** untuk proyek **DENRYU — Power Plant Anatomy & Energy Systems Explorer** (`denryu-hydro-unit-01`, PLTA konvensional Francis 50 MW / 24-kutub / 50 Hz) dengan **0% duplikasi** terhadap **2.500 file aset** yang telah selesai diproduksi dan tervalidasi pada Gelombang 1–5 — mendorong total ekosistem aset DENRYU melampaui tonggak **3.040 file** lintas **84 kategori**!
>
> **Status & Batasan Dokumen:** Hanya analisis codebase mendalam, daftar spesifikasi 540 aset baru, dan petunjuk lokasi pemasangan. Belum ada file aset biner Gelombang 6 yang dibuat pada tahap ini, dan **tidak ada satu pun kode sumber aplikasi** (`apps/web/src/`, `apps/web/index.html`, `apps/web/public/models/manifest.json`, `crates/`, `apps/api/`, `data/`) yang diubah.

---

## 1. Ringkasan Eksekutif & Jaminan Zero-Overlap

| Gelombang | Cakupan Kategori | Dokumen Panduan | Jumlah File | Status |
| --- | --- | --- | ---: | --- |
| **Gelombang 1** | Kategori 1 – Kategori 12 | [`ASSET_CATALOG_AND_PLACEMENT_GUIDE.md`](./ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) | **467 file** | Selesai & tervalidasi (`78.70 MB`) |
| **Gelombang 2** | Kategori 13 – Kategori 26 | [`ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE2_EXPANSION_GUIDE.md) | **484 file** | Selesai & tervalidasi (`58.44 MB`) |
| **Gelombang 3** | Kategori 27 – Kategori 40 | [`ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE3_DEEP_EXPANSION_GUIDE.md) | **466 file** | Selesai & tervalidasi (`42.96 MB`) |
| **Gelombang 4** | Kategori 41 – Kategori 54 | [`ASSET_CATALOG_WAVE4_ULTRA_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE4_ULTRA_EXPANSION_GUIDE.md) | **546 file** | Selesai & tervalidasi (`33.25 MB`) |
| **Gelombang 5** | Kategori 55 – Kategori 68 | [`ASSET_CATALOG_WAVE5_MASTER_EXPANSION_GUIDE.md`](./ASSET_CATALOG_WAVE5_MASTER_EXPANSION_GUIDE.md) | **537 file** | Selesai & tervalidasi (`39.94 MB`) |
| **Gelombang 6 (Dokumen Ini)** | **Kategori 69 – Kategori 84** | **`ASSET_CATALOG_WAVE6_ULTIMATE_EXPANSION_GUIDE.md`** | **540 file** | Terpetakan 100% — siap diproduksi |
| **TOTAL EKOSISTEM DENRYU** | **84 Kategori Aset Lengkap** | **6 Dokumen Katalog Modular** | **3.040 file** | 0% tumpang tindih path/konsep |

### Tabel Rekapitulasi 16 Kategori Baru Gelombang 6 (Kategori 69 – Kategori 84)

| No | Kategori Ekspansi (Gelombang 6) | Direktori Target Utama (100% Baru — 0% Overlap) | Jumlah File | Prioritas |
| :---: | --- | --- | ---: | :---: |
| **69** | Ekspansi 3D Tahap 6 (36 Model `X-Ray Hologram Blueprint`, 10 Unit Proteksi/Relay Switchgear 3D & 8 Sub-Assembly Potongan Mikro) | `apps/web/public/models/{xray-blueprints,protection-3d,micro-cutaways}/` | **54** | W6-P1 |
| **70** | Ekspansi Tekstur Tahap 6 (8 Set PBR Geologi/HV `pbr-w6`, 12 Stensil Plat Nama IEC & Kode Pipa ISO 14726 & 8 Flow Normal Maps) | `apps/web/public/textures/{pbr-w6,nameplates,flow-normals}/` | **44** | W6-P1 |
| **71** | 36 Kartu Edge Relasi Fisika (`data/component-metadata/relationships.json` 36/36) & 6 Peta Sub-Graf Domain Relasi | `apps/web/public/images/{rel-edges,rel-domains}/` | **42** | W6-P0 |
| **72** | 36 Kartu Profil Elevasi & Lokasi Fisik (`physicalLocation` + Datum EL) & 12 Diagram Frustum Preset Kamera (`presets.ts` 12/12) | `apps/web/public/images/{elevations,camera-diagrams}/` | **48** | W6-P0 |
| **73** | Paritas Audio Komponen 36/36 Eropa & Amerika Latin — Spanyol (`es`), Prancis (`fr`), & Jerman (`de`) (`3 × 36` `.mp3` `-16 LUFS`) | `apps/web/public/audio/components/{es,fr,de}/` | **108** | W6-P2 |
| **74** | 13 Kartu Panduan Kontrol `ControlDeck.tsx` (6 Slider + 5 Kondisi + 2 Mode) & 5 Panduan Baca Grafik `SimulationCharts.tsx` | `apps/web/public/images/{sim-controls,sim-charts-guide}/` | **18** | W6-P0 |
| **75** | 16 Infografis Sistem Proteksi ANSI/IEEE (`87G, 87T, 32, 40, 25, 81, 64G, 63`), Black-Start & Transien Jaringan Listrik | `apps/web/public/images/protection/` | **16** | W6-P1 |
| **76** | 12 Profil Studi Kasus Pembangkit Dunia Nyata & 8 Skenario Latihan Darurat Operator Step-by-Step (`.json`) | `apps/web/public/data-packs/{case-studies,training-drills}/` | **20** | W6-P1 |
| **77** | 24 SFX Mekanis/Hidrolik/Elektrikal Spesifik Komponen 3D & 12 Nada Alarm Ruang Kontrol SCADA ISA-18.2 (`.ogg` Opus 48 kHz) | `apps/web/public/audio/{sfx-plant,scada-alarms}/` | **36** | W6-P2 |
| **78** | 7 Kartu Standar & Referensi Primer (`glossary-and-refs.json` 7/7) & 9 Infografis Komparasi Tipologi Turbin/Bendungan/Sejarah | `apps/web/public/images/{standards,hydro-compare}/` | **16** | W6-P1 |
| **79** | 16 Modul Praktikum Kampus Cetak ISO A4 (8 Lembar Kerja Praktikum Mahasiswa EN+ID & 8 Kunci Jawaban + Rubrik Dosen `.pdf`) | `docs/media/lab-worksheets/` | **16** | W6-P3 |
| **80** | 12 Widget Simulasi & Kalkulator Teknik Lanjutan HTML5 Offline Mandiri Tahap 2 (`file://`, Zero-CDN: Hill Chart 2D, Graf 36-Node, Relay 87G/25, Capstone Sizer) | `docs/media/interactive-widgets-pro/` | **12** | W6-P2 |
| **81** | 24 Klip Video WebGL Lanjutan (6 Skenario Simulator A–F 3D, 3 Mode Inspeksi Runner & 3 Alur Energi Makro `.webm` + `.gif`) | `docs/media/{sim-3d-demos,runner-mode-videos,energy-flow-clips}/` | **24** | W6-P3 |
| **82** | 18 Dataset Ilmiah CSV Siap Python/MATLAB/Excel, 6 JSON Schema Kontrak Data (`Draft 2020-12`) & 6 Jupyter Notebook Analitik (`.ipynb`) | `docs/media/{science-datasets,notebooks-adv}/` | **30** | W6-P2 |
| **83** | 12 Shader GLSL Fisika & Post-Processing (`w6/`), 12 Paket Koreografi Kamera/Animasi JSON & 6 Kit Potong-Belah 3D-Print `.stl` | `apps/web/public/{shaders/w6,data-packs/choreography}/`, `docs/media/3d-print/cutaway-kits/` | **30** | W6-P2 |
| **84** | 12 Lencana Gamifikasi Mastery LMS (`.svg`), 8 Kartu OpenGraph/Sosial 3D (`1200×630` `.png`) & 6 Banner Lebar `4:1` (`1920×480` `.png`) | `apps/web/public/images/badges-achievements/`, `docs/media/{social-cards-w6,banners-w6}/` | **26** | W6-P3 |
| | **TOTAL ASET EKSPANSI GELOMBANG 6** | **33 Direktori Target Baru (0% Overlap)** | **540 file** | |

---

## 2. Landasan Audit Codebase Gelombang 6

Audit mendalam terhadap berkas sumber DENRYU yang belum memiliki aset pendamping khusus di Gelombang 1–5 menemukan celah-celah konkret berikut:

1. **36 Relasi Kausal di `data/component-metadata/relationships.json` (6 Domain Fisika):** Seluruh 36 edge relasi (`rel-dam-impounds-reservoir` … `rel-tailrace-to-downstream`) lintas 6 domain (`hydraulic_flow`, `mechanical_coupling`, `electrical_power`, `electromagnetic`, `structural_support`, `thermal_cooling`) belum memiliki kartu visual edge per relasi maupun peta sub-graf domain → ditutup **Kategori 71**.
2. **12 Preset Kamera di `apps/web/src/components-3d/presets.ts` & Field `physicalLocation` + `explodeVector` di `components.json`:** Ketepatan koordinat kamera `[position, target]` dan elevasi datum (`EL +86 m` hingga `EL -5.3 m`) belum tervisualisasi dalam diagram frustum kamera & profil elevasi per komponen → ditutup **Kategori 72**.
3. **Kontrol `ControlDeck.tsx` (13 Kontrol) & 4 Grafik `SimulationCharts.tsx` + Strip 6 KPI `GenerationSimulatorPage.tsx`:** Pengguna baru dan mahasiswa membutuhkan panduan visual per kontrol slider/kondisi operasi dan panduan membaca setiap grafik Recharts + video 3D Skenario A–F → ditutup **Kategori 74 & 81A**.
4. **7 Standar & Literatur Primer di `data/reference-data/glossary-and-refs.json` (`IEC 60041`, `IEC 60193`, `USBR Monograph 20`, `USACE EM 1110-2-4205`, `IEEE Std C50.12`, `Gulliver & Arndt`, `Warnick`):** Bagian bibliografi `TechnicalLibraryPage.tsx` belum memiliki kartu visual rangkuman standar & infografis perbandingan tipologi turbin → ditutup **Kategori 78**.
5. **Paritas Audio Komponen 36/36 & Lanskap Suara Fisik Pabrik:** `audio/components/` baru mencakup `en/id/ja` sementara `voiceover/` sudah 10 bahasa; selain itu aksi mekanis spesifik di `PlantScene.tsx` & `FlowVisualizers.tsx` serta alarm ruang kontrol SCADA ISA-18.2 belum memiliki SFX per-peristiwa → ditutup **Kategori 73 & 77**.
6. **Proteksi Elektrikal ANSI/IEEE, Praktikum Lab A4, Dataset CSV/Jupyter & Widget Teknik Pro:** Melengkapi sisi proteksi sistem tenaga (3D relay + 16 infografis ANSI), lembar kerja praktikum kampus siap cetak + kunci dosen, 18 CSV + 6 JSON Schema + 6 `.ipynb`, serta 12 widget HTML5 offline tahap 2 (termasuk Hill Chart 2D, graf 36-node, dan simulator trip relay) → ditutup **Kategori 69, 70, 75, 76, 79, 80, 82, 83, & 84**.

---

## 3. Daftar Lengkap 540 Aset Gelombang 6 & Petunjuk Pemasangan

---

### KATEGORI 69: Ekspansi 3D Tahap 6 — 36 Model `X-Ray Blueprint`, 10 Unit Proteksi Switchgear 3D & 8 Potongan Mikro (`54 file` `.glb`)

*Format: glTF 2.0 binary (`.glb`), `+Y Up / +X Downstream`, skala `1 unit = 1 m`.*

#### 69A. 36 Translucent `X-Ray / Hologram Blueprint` Component Models (`apps/web/public/models/xray-blueprints/`)

| Range ID Aset | Pola Path (`apps/web/public/models/xray-blueprints/xray-<componentId>.glb`) | Deskripsi | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| `W6-XRY-001` – `W6-XRY-036` | `xray-comp-reservoir.glb` … `xray-comp-downstream-channel.glb` (**36/36 komponen kanonik**) | Material kaca hologram biru-sian transparan (`#36C5D9`, `opacity 0.28`, `emissiveIntensity 0.55`, `DoubleSide`) untuk melihat interior saat mode ghost/transparent | `PlantScene.tsx` & `ComponentGroup.tsx` (ketika `isolatedId` atau `transparentIds` aktif) |

#### 69B. 10 Physical ANSI/IEEE Electrical Protection & Black-Start 3D Units (`apps/web/public/models/protection-3d/`)

| Range ID Aset | Daftar 10 File (`apps/web/public/models/protection-3d/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-P3D-001` – `W6-P3D-005` | `prot-differential-relay-87g-cabinet.glb`, `prot-synchrocheck-relay-25-panel.glb`, `prot-surge-arrester-132kv-column.glb`, `prot-current-transformer-ct-132kv.glb`, `prot-voltage-transformer-cvt-132kv.glb` | Dekorasi rekayasa ruang kontrol & `SubEElectrical.tsx` (`comp-switchyard`, `comp-circuit-breaker`) |
| `W6-P3D-006` – `W6-P3D-010` | `prot-buchholz-gas-relay-assembly.glb`, `prot-dc-battery-bank-110v-rack.glb`, `prot-diesel-blackstart-genset.glb`, `prot-excitation-thyristor-bridge.glb`, `prot-governor-pid-cabinet-console.glb` | `SubEElectrical.tsx` (`comp-step-up-transformer`), `SubDGenerator.tsx` (`comp-excitation-system`), & `Powerhouse.tsx` |

#### 69C. 8 High-Detail Mechanical Micro-Cutaway Sub-Assemblies (`apps/web/public/models/micro-cutaways/`)

| Range ID Aset | Daftar 8 File (`apps/web/public/models/micro-cutaways/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-MCT-001` – `W6-MCT-004` | `mcut-labyrinth-seal-ring-pair.glb`, `mcut-kingsbury-tilting-thrust-pad.glb`, `mcut-roebel-transposed-stator-bar.glb`, `mcut-salient-pole-dovetail-key.glb` | Pratinjau 3D zoom-in pada tab `Construction` (`ComponentInspector.tsx`) untuk `comp-runner`, `comp-bearings`, `comp-stator-winding`, `comp-rotor` |
| `W6-MCT-005` – `W6-MCT-008` | `mcut-wicket-gate-shear-pin-link.glb`, `mcut-miv-inflatable-service-seal.glb`, `mcut-penstock-expansion-gland-ring.glb`, `mcut-gsu-oltc-tap-changer-drum.glb` | Pratinjau 3D zoom-in mekanis untuk `comp-guide-vanes`, `comp-main-inlet-valve`, `comp-penstock`, & `comp-step-up-transformer` |

---

### KATEGORI 70: Ekspansi Tekstur Tahap 6 — 8 PBR Geologi/HV, 12 Plat Nama IEC/ISO & 8 Flow Normal Maps (`44 file` `.png`)

#### 70A. 8 Civil, Metallurgy & HV Electrical PBR Sets (`24 file`: `albedo.png`, `normal.png`, `orm.png` `1024²` di `apps/web/public/textures/pbr-w6/`)

| Range ID Aset | Direktori Material (`pbr-w6/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-PB6-001` – `W6-PB6-004` | `granite-bedrock-wet-fissure/`, `shotcrete-tunnel-lining/`, `babbitt-tin-bearing-alloy/`, `silicon-steel-laminated-stack/` | Fondasi `SubAReservoirDam.tsx`, `comp-pressure-tunnel`, permukaan `comp-bearings`, & inti laminasi `comp-stator` |
| `W6-PB6-005` – `W6-PB6-008` | `porcelain-ribbed-hv-shed/`, `copper-roebel-insulated-tape/`, `cast-ductile-iron-flange/`, `anti-slip-diamond-treadplate/` | Insulator `SubEElectrical.tsx`, belitan `comp-stator-winding`, flens `comp-main-inlet-valve`, & lantai `Powerhouse.tsx` |

#### 70B. 12 IEC Equipment Nameplates & ISO 14726 Pipe Color Code Stencils (`512×256` `.png` di `apps/web/public/textures/nameplates/`)

| Range ID Aset | Daftar 12 File (`apps/web/public/textures/nameplates/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-NMP-001` – `W6-NMP-006` | `plate-unit01-50mw-francis.png`, `plate-generator-11kv-24pole.png`, `plate-gsu-60mva-11-132kv.png`, `plate-penstock-128m-design.png`, `plate-crane-swl-120t.png`, `plate-governor-hpu-63bar.png` | Stiker plat nama peralatan nyata pada `SubC`, `SubD`, `SubE`, `SubB`, & `Powerhouse.tsx` |
| `W6-NMP-007` – `W6-NMP-012` | `pipe-iso-cooling-water-green.png`, `pipe-iso-lubrication-oil-amber.png`, `pipe-iso-hydraulic-ctrl-orange.png`, `pipe-iso-fire-co2-red.png`, `pipe-iso-compressed-air-blue.png`, `pipe-iso-drainage-dewatering-grey.png` | Gelang kode warna pipa bantu ISO 14726 pada `Powerhouse.tsx` & `kitbash/` |

#### 70C. 8 Directional Flow & Electromagnetic Vector Normal Maps (`512×512` `.png` di `apps/web/public/textures/flow-normals/`)

| Range ID Aset | Daftar 8 File (`apps/web/public/textures/flow-normals/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-FLN-001` – `W6-FLN-008` | `flowmap-reservoir-gentle.png`, `flowmap-intake-bellmouth-accel.png`, `flowmap-spiral-volute-vortex.png`, `flowmap-runner-blade-cascade.png`, `flowmap-draft-tube-diffuser.png`, `flowmap-spillway-chute-fast.png`, `flowmap-tailrace-ripple-calm.png`, `flowmap-airgap-em-wave.png` | Input UV-advection normal/flow-map pada `FlowVisualizers.tsx` & shader `w6/` (`Kat. 83A`) |

---

### KATEGORI 71: 36 Kartu Edge Relasi Fisika (`relationships.json`) & 6 Peta Sub-Graf Domain Relasi (`42 file` `.svg`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **71A. 36 Causal Relationship Edge Cards** | `W6-REL-001` – `W6-REL-036` | `apps/web/public/images/rel-edges/<relId>.svg` (**36/36 relasi kanonik** dari `data/component-metadata/relationships.json`: `rel-dam-impounds-reservoir.svg` … `rel-tailrace-to-downstream.svg`) | `ComponentInspector.tsx` (tab `Relations` — kartu visual detail setiap koneksi hulu/hilir dan arah aliran energi) |
| **71B. 6 Physics Domain Sub-Graph Maps** | `W6-DOM-001` – `W6-DOM-006` | `apps/web/public/images/rel-domains/`: `domain-hydraulic-flow.svg`, `domain-mechanical-coupling.svg`, `domain-electrical-power.svg`, `domain-electromagnetic.svg`, `domain-structural-support.svg`, `domain-thermal-cooling.svg` | `PlantAnatomyPage.tsx` & `TechnicalLibraryPage.tsx` (filter lapisan fisika sistem pembangkit) |

---

### KATEGORI 72: 36 Kartu Profil Elevasi & Lokasi Fisik + 12 Diagram Frustum Preset Kamera (`48 file` `.svg`)

| Kelompok | Range ID Aset | Direktori & Daftar File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **72A. 36 Component Elevation Datum & Location Cards** | `W6-ELV-001` – `W6-ELV-036` | `apps/web/public/images/elevations/elev-<componentId>.svg` (**36/36 komponen**, menampilkan datum vertikal EL `+86 m` s.d. `-5.3 m`, `physicalLocation`, & vektor `explodeVector` + `cameraFocusOffset`) | `ComponentInspector.tsx` (tab `Overview` — indikator lokasi geospasial & ketinggian hidrolik komponen) |
| **72B. 12 Camera Preset Frustum & Coordinate Diagrams** | `W6-CAM-001` – `W6-CAM-012` | `apps/web/public/images/camera-diagrams/`: `cam-diag-full-plant.svg`, `cam-diag-overview-hero.svg`, `cam-diag-dam-overview.svg`, `cam-diag-intake-submerged.svg`, `cam-diag-conveyance-profile.svg`, `cam-diag-turbine-cutaway.svg`, `cam-diag-blade-inspection.svg`, `cam-diag-shaft-coupling.svg`, `cam-diag-generator-hall.svg`, `cam-diag-transformer-bay.svg`, `cam-diag-switchyard-grid.svg`, `cam-diag-tailrace-exit.svg` | `AnatomyToolbar.tsx:44–56` & dokumentasi `apps/web/src/components-3d/presets.ts` |

---

### KATEGORI 73: Paritas Audio Komponen 36/36 Spanyol (`es`), Prancis (`fr`), & Jerman (`de`) (`108 file` `.mp3`)

*Spesifikasi: Mono 44.1 kHz, 128 kbps MP3, dinormalisasi `-16 LUFS` (EBU R128 / podcast-web standard).*

| Kelompok | Range ID Aset | Direktori & Pola File | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **73A. 36 Spanish Component Briefs (`es`)** | `W6-CMPE-001` – `W6-CMPE-036` | `apps/web/public/audio/components/es/audio-<componentId>.mp3` (`36 file`, suara native `es`) | `ComponentInspector.tsx` (tombol audio komponen saat bahasa UI = Spanyol) |
| **73B. 36 French Component Briefs (`fr`)** | `W6-CMPF-001` – `W6-CMPF-036` | `apps/web/public/audio/components/fr/audio-<componentId>.mp3` (`36 file`, suara native `fr`) | `ComponentInspector.tsx` (tombol audio komponen saat bahasa UI = Prancis) |
| **73C. 36 German Component Briefs (`de`)** | `W6-CMPD-001` – `W6-CMPD-036` | `apps/web/public/audio/components/de/audio-<componentId>.mp3` (`36 file`, suara native `de`) | `ComponentInspector.tsx` (tombol audio komponen saat bahasa UI = Jerman) |

---

### KATEGORI 74: 13 Kartu Panduan Kontrol `ControlDeck.tsx` & 5 Panduan Baca Grafik `SimulationCharts.tsx` (`18 file` `.svg`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **74A. 13 Simulator Control Reference Cards** | `W6-CTL-001` – `W6-CTL-013` | `apps/web/public/images/sim-controls/`: `ctrl-net-head.svg`, `ctrl-flow-rate.svg`, `ctrl-guide-vane.svg`, `ctrl-requested-load.svg`, `ctrl-turbine-eff.svg`, `ctrl-generator-eff.svg`, `ctrl-cond-normal.svg`, `ctrl-cond-partial-load.svg`, `ctrl-cond-high-load.svg`, `ctrl-cond-startup.svg`, `ctrl-cond-shutdown.svg`, `ctrl-mode-operating-curve.svg`, `ctrl-mode-fixed-manual.svg` | `ControlDeck.tsx:72–250` (popover bantuan `?` di sebelah tiap slider, pemilih kondisi operasi, & mode efisiensi) |
| **74B. 5 Chart & KPI Reading Guide Cards** | `W6-CHG-001` – `W6-CHG-005` | `apps/web/public/images/sim-charts-guide/`: `chart-guide-01-power-cascade.svg`, `chart-guide-02-francis-eff-curve.svg`, `chart-guide-03-load-balance.svg`, `chart-guide-04-dispatch-timeline.svg`, `chart-guide-05-six-kpi-strip.svg` | `SimulationCharts.tsx:66–220` & `GenerationSimulatorPage.tsx:91–151` |

---

### KATEGORI 75: 16 Infografis Sistem Proteksi ANSI/IEEE, Relay & Transien Jaringan Listrik (`16 file` `.svg`)

*Direktori: `apps/web/public/images/protection/` (`860×440` SVG bertema lab gelap DENRYU).*

| Range ID Aset | Daftar 16 File (`apps/web/public/images/protection/...`) | Lokasi Pemasangan di Codebase |
| --- | --- | --- |
| `W6-PRT-001` – `W6-PRT-008` | `prot-01-ansi-device-codes-map.svg`, `prot-02-87g-stator-differential-zone.svg`, `prot-03-87t-gsu-transformer-differential.svg`, `prot-04-32-reverse-power-motoring-trip.svg`, `prot-05-40-loss-of-field-excitation.svg`, `prot-06-25-synchrocheck-closing-window.svg`, `prot-07-81ou-frequency-droop-gov-response.svg`, `prot-08-59-27-over-under-voltage-v-hz.svg` | `TechnicalLibraryPage.tsx` (seksi Proteksi Elektrikal) & `ComponentInspector.tsx` (`comp-circuit-breaker`, `comp-stator-winding`, `comp-step-up-transformer`) |
| `W6-PRT-009` – `W6-PRT-016` | `prot-09-64g-100pct-stator-ground-fault.svg`, `prot-10-buchholz-gas-sudden-pressure-63.svg`, `prot-11-overspeed-mechanical-centrifugal-12.svg`, `prot-12-bearing-rtd-thermal-trip-38.svg`, `prot-13-black-start-islanding-sequence.svg`, `prot-14-load-rejection-runaway-curve.svg`, `prot-15-avr-reactive-mvar-capability-curve.svg`, `prot-16-dc-110v-trip-coil-redundancy.svg` | `EngineeringInsightsPage.tsx` & pelatihan operator sistem proteksi |

---

### KATEGORI 76: 12 Profil Studi Kasus Pembangkit Dunia Nyata & 8 Drill Latihan Darurat Operator (`20 file` `.json`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **76A. 12 Reference Hydro Plant Case Studies** | `W6-CST-001` – `W6-CST-012` | `apps/web/public/data-packs/case-studies/`: `case-01-micro-hydro-500kw-pelton.json`, `case-02-small-hydro-5mw-run-of-river.json`, `case-03-medium-francis-50mw-denryu-ref.json`, `case-04-kaplan-low-head-20m-120mw.json`, `case-05-high-head-pelton-600m-150mw.json`, `case-06-large-francis-250mw-deep-gorge.json`, `case-07-mega-hydro-700mw-itaipu-class.json`, `case-08-pumped-storage-300mw-reversible.json`, `case-09-tropical-monsoon-indonesia-cirata-class.json`, `case-10-alpine-glacial-high-head-class.json`, `case-11-60hz-north-america-24pole-300rpm.json`, `case-12-island-grid-frequency-regulation-unit.json` | Pemilih profil komparasi pembangkit pada `OverviewPage.tsx` & `GenerationSimulatorPage.tsx` |
| **76B. 8 Operator Emergency Training Drills** | `W6-DRL-001` – `W6-DRL-008` | `apps/web/public/data-packs/training-drills/`: `drill-01-cold-black-start-to-grid.json`, `drill-02-full-load-rejection-emergency.json`, `drill-03-dry-season-low-head-optimization.json`, `drill-04-trash-rack-headloss-diagnosis.json`, `drill-05-cavitation-vortex-escape.json`, `drill-06-peak-evening-dispatch-ramp.json`, `drill-07-degraded-cooling-thermal-derate.json`, `drill-08-controlled-maintenance-shutdown.json` | Mode latihan operator terpandu pada `ControlDeck.tsx` & `EngineeringInsightsPage.tsx` |

---

### KATEGORI 77: 24 SFX Fisik Pabrik Spesifik Komponen & 12 Nada Alarm SCADA ISA-18.2 (`36 file` `.ogg` Opus 48 kHz)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **77A. 24 Component-Specific Mechanical/Hydraulic/Electrical SFX** | `W6-SFX-001` – `W6-SFX-024` | `apps/web/public/audio/sfx-plant/`: `sfx-spillway-gate-hoist-motor.ogg`, `sfx-spillway-flood-cascade.ogg`, `sfx-trash-rack-rake-scrape.ogg`, `sfx-intake-gate-hydraulic-drop.ogg`, `sfx-surge-tank-water-slosh.ogg`, `sfx-penstock-pressure-pulse.ogg`, `sfx-miv-spherical-rotate-open.ogg`, `sfx-miv-seal-deflate-hiss.ogg`, `sfx-wicket-gate-servomotor-move.ogg`, `sfx-francis-runner-bep-smooth-hum.ogg`, `sfx-francis-partload-vortex-rumble.ogg`, `sfx-cavitation-bubble-crackle.ogg`, `sfx-thrust-bearing-oil-pump.ogg`, `sfx-generator-24pole-50hz-hum.ogg`, `sfx-exciter-field-flash-buzz.ogg`, `sfx-cooling-fan-air-duct.ogg`, `sfx-breaker-52g-sync-clunk.ogg`, `sfx-breaker-52g-trip-snap.ogg`, `sfx-gsu-transformer-100hz-buzz.ogg`, `sfx-switchyard-disconnector-motor.ogg`, `sfx-hv-132kv-corona-crackle.ogg`, `sfx-overhead-crane-trolley-bell.ogg`, `sfx-draft-tube-suction-whoosh.ogg`, `sfx-tailrace-river-exit-flow.ogg` | Audio spasial 3D (`PositionalAudio` Three.js) di `PlantScene.tsx`, `FlowVisualizers.tsx`, & `SubA`–`SubF` |
| **77B. 12 SCADA Control Room Alarm & Confirmation Tones (ISA-18.2)** | `W6-ALM-001` – `W6-ALM-012` | `apps/web/public/audio/scada-alarms/`: `alarm-01-sync-ready-chime.ogg`, `alarm-02-breaker-closed-confirm.ogg`, `alarm-03-low-head-advisory.ogg`, `alarm-04-part-load-vortex-caution.ogg`, `alarm-05-cavitation-warning-beep.ogg`, `alarm-06-load-deficit-alert.ogg`, `alarm-07-overspeed-urgent-siren.ogg`, `alarm-08-bearing-overtemp-warning.ogg`, `alarm-09-buchholz-gas-trip-horn.ogg`, `alarm-10-reverse-power-motoring.ogg`, `alarm-11-parity-check-pass-tone.ogg`, `alarm-12-alarm-acknowledge-silence.ogg` | Strip peringatan `GenerationSimulatorPage.tsx:154–190` & `EngineeringInsightsPage.tsx` (mute default, opsional operator) |

---

### KATEGORI 78: 7 Kartu Standar & Referensi Primer (`glossary-and-refs.json`) & 9 Infografis Komparasi Teknik (`16 file` `.svg`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan di Codebase |
| --- | --- | --- | --- |
| **78A. 7 Primary Engineering Standards & Textbook Cards** | `W6-STD-001` – `W6-STD-007` | `apps/web/public/images/standards/`: `std-iec-60041.svg`, `std-iec-60193.svg`, `std-usbr-20.svg`, `std-usace-em1110.svg`, `std-ieee-c50-12.svg`, `std-gulliver-arndt.svg`, `std-warnick.svg` | `TechnicalLibraryPage.tsx` (seksi *Primary Technical Bibliography* — 7/7 referensi kanonik) |
| **78B. 9 Hydropower Typology & Historical Comparison Infographics** | `W6-CMP-001` – `W6-CMP-009` | `apps/web/public/images/hydro-compare/`: `cmp-01-pelton-francis-kaplan-envelope.svg`, `cmp-02-specific-speed-ns-spectrum.svg`, `cmp-03-gravity-vs-arch-vs-embankment-dam.svg`, `cmp-04-vertical-vs-horizontal-francis.svg`, `cmp-05-storage-vs-run-of-river-vs-pumped.svg`, `cmp-06-50hz-vs-60hz-pole-speed-matrix.svg`, `cmp-07-surface-vs-underground-powerhouse.svg`, `cmp-08-history-waterwheel-to-digital-twin.svg`, `cmp-09-world-landmark-hydro-scale-chart.svg` | `TechnicalLibraryPage.tsx`, `OverviewPage.tsx`, & slide kuliah Pengantar Teknik Hidro |

---

### KATEGORI 79: 16 Modul Praktikum Kampus Cetak ISO A4 — 8 Lembar Kerja Mahasiswa & 8 Kunci/Rubrik Dosen (`16 file` `.pdf`)

*Direktori: `docs/media/lab-worksheets/` — format ISO A4 (`210 × 297 mm`), siap cetak kelas S1 Teknik Mesin/Elektro/Sipil.*

| Kelompok | Range ID Aset | Daftar 16 File (`docs/media/lab-worksheets/...`) | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **79A. 8 Student Lab Worksheets (EN+ID)** | `W6-LAB-001` – `W6-LAB-008` | `lab-01-plant-anatomy-scavenger-hunt.pdf`, `lab-02-head-flow-orifice-verification.pdf`, `lab-03-francis-bep-efficiency-mapping.pdf`, `lab-04-cavitation-thoma-sigma-audit.pdf`, `lab-05-synchronous-speed-torque-lab.pdf`, `lab-06-transformer-voltage-loss-experiment.pdf`, `lab-07-scenarios-a-to-f-comparative-report.pdf`, `lab-08-rust-wasm-python-parity-verification.pdf` | Tugas praktikum mingguan mahasiswa di lab komputer kampus & LMS |
| **79B. 8 Instructor Answer Keys & Rubrics** | `W6-KEY-001` – `W6-KEY-008` | `lab-01-instructor-key-rubric.pdf`, `lab-02-instructor-key-rubric.pdf`, `lab-03-instructor-key-rubric.pdf`, `lab-04-instructor-key-rubric.pdf`, `lab-05-instructor-key-rubric.pdf`, `lab-06-instructor-key-rubric.pdf`, `lab-07-instructor-key-rubric.pdf`, `lab-08-instructor-key-rubric.pdf` | Panduan penilaian asisten lab & dosen pengampu |

---

### KATEGORI 80: 12 Widget Simulasi & Kalkulator Teknik Lanjutan HTML5 Offline Tahap 2 (`12 file` `.html`)

*Direktori: `docs/media/interactive-widgets-pro/` — 100% single-file zero-CDN standalone HTML5 (`file://` / `<iframe>`), melengkapi 12 widget Gelombang 5 menjadi **24 aplikasi offline mandiri**.*

| ID Aset | Target File Path | Fungsi Interaktif Offline Lanjutan |
| --- | --- | --- |
| `W6-PRO-001` | `docs/media/interactive-widgets-pro/pro-01-interactive-36-node-relationship-graph.html` | Eksplorator graf jaringan 36 komponen × 36 relasi interaktif dengan filter 6 domain fisika |
| `W6-PRO-002` | `docs/media/interactive-widgets-pro/pro-02-francis-hill-chart-2d-explorer.html` | Peta kontur 2D Hill Chart Francis ($H \times Q$) interaktif — klik titik operasi & baca efisiensi |
| `W6-PRO-003` | `docs/media/interactive-widgets-pro/pro-03-turbine-selector-head-flow-wizard.html` | Wizard pemilih jenis turbin (Pelton / Francis / Kaplan / Bulb) otomatis dari Head & Debit |
| `W6-PRO-004` | `docs/media/interactive-widgets-pro/pro-04-ansi-protection-relay-trip-simulator.html` | Simulator injeksi gangguan proteksi (87G, 32, 40, 25, Buchholz 63) + log sekuens trip SCADA |
| `W6-PRO-005` | `docs/media/interactive-widgets-pro/pro-05-black-start-startup-checklist-trainer.html` | Pelatih interaktif urutan prosedur startup dingin / black-start hingga breaker 52G tertutup |
| `W6-PRO-006` | `docs/media/interactive-widgets-pro/pro-06-dam-stability-sliding-overturning-calc.html` | Kalkulator stabilitas geser, guling, & tekanan uplift bendungan gravitasi beton (ICOLD) |
| `W6-PRO-007` | `docs/media/interactive-widgets-pro/pro-07-penstock-wall-thickness-hoop-stress-calc.html` | Kalkulator tegangan hoop Barlow $\sigma_\theta = P D / (2 t)$ & tebal dinding baja pipa pesat |
| `W6-PRO-008` | `docs/media/interactive-widgets-pro/pro-08-generator-mvar-capability-curve-explorer.html` | Eksplorator kurva kapabilitas P–Q generator 60 MVA (batas stator, rotor, & under-excitation) |
| `W6-PRO-009` | `docs/media/interactive-widgets-pro/pro-09-reservoir-hydrology-mass-balance-sim.html` | Simulasi neraca massa waduk 12 bulan (musim hujan vs kemarau, e-flow, & ketinggian FSL/MOL) |
| `W6-PRO-010` | `docs/media/interactive-widgets-pro/pro-10-rust-vs-ts-parity-diff-inspector.html` | Inspektor uji paritas persamaan manual vs engine DENRYU dengan kalkulasi galat relatif |
| `W6-PRO-011` | `docs/media/interactive-widgets-pro/pro-11-bilingual-glossary-search-encyclopedia.html` | Ensiklopedia pencarian cepat glosarium, persamaan SI, & 7 standar IEC/IEEE/USBR offline |
| `W6-PRO-012` | `docs/media/interactive-widgets-pro/pro-12-hydropower-design-capstone-sizer.html` | Kalkulator prarancangan PLTA utuh (Head + Flow → diameter penstock, runner, kutub, trafo, LCOE) |

---

### KATEGORI 81: 24 Klip Video Demonstrasi 3D WebGL Lanjutan — Skenario A–F, Mode Runner & Alur Energi (`24 file`: `.webm` + `.gif`)

| Kelompok | Range ID Aset | Daftar File (`docs/media/...`) | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **81A. 6 Synchronized 3D Scenario A–F Demos (`12 file`)** | `W6-S3D-001` – `W6-S3D-012` | `docs/media/sim-3d-demos/`: `sim3d-scenario-{a-normal,b-reduced-flow,c-reduced-head,d-degraded-eff,e-high-load,f-fixed-manual}.{webm,gif}` | Pratinjau cepat 6 skenario di `ControlDeck.tsx` & `GenerationSimulatorPage.tsx:193–217` |
| **81B. 3 Francis Runner Inspection Mode Demos (`6 file`)** | `W6-RMV-001` – `W6-RMV-006` | `docs/media/runner-mode-videos/`: `runner-video-{exploded-separation,blade-closeup-orbit,cross-section-reveal}.{webm,gif}` | Demonstrasi 5 mode khusus `comp-runner` pada `AnatomyToolbar.tsx:8–14` |
| **81C. 3 Macro Energy-Flow Transformation Clips (`6 file`)** | `W6-EFL-001` – `W6-EFL-006` | `docs/media/energy-flow-clips/`: `eflow-{01-hydraulic-head-to-runner,02-mechanical-shaft-torque,03-electromagnetic-to-132kv}.{webm,gif}` | Presentasi `OverviewPage.tsx` & transisi presentasi kelas |

---

### KATEGORI 82: 18 Dataset Ilmiah CSV, 6 JSON Schema Kontrak Data & 6 Jupyter Notebook Analitik (`30 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Penggunaan |
| --- | --- | --- | --- |
| **82A. 18 Scientific Engineering CSV Datasets** | `W6-CSV-001` – `W6-CSV-018` | `docs/media/science-datasets/`: `ds-01-head-sweep-25-to-120m.csv`, `ds-02-flow-sweep-5-to-80m3s.csv`, `ds-03-wicket-gate-0-to-100pct.csv`, `ds-04-francis-hill-chart-grid-20x20.csv`, `ds-05-annual-8760h-synthetic-dispatch.csv`, `ds-06-monsoon-vs-drought-hydrograph.csv`, `ds-07-cavitation-thoma-sigma-matrix.csv`, `ds-08-water-hammer-closure-sensitivity.csv`, `ds-09-transmission-line-loss-voltages.csv`, `ds-10-generator-capability-pq-boundary.csv`, `ds-11-36-components-master-bom-table.csv`, `ds-12-36-relationships-adjacency-edges.csv`, `ds-13-9-stages-energy-transformation.csv`, `ds-14-6-scenarios-benchmark-matrix.csv`, `ds-15-lcoe-50yr-cashflow-model.csv`, `ds-16-co2-lifecycle-comparison-ipcc.csv`, `ds-17-synchronous-pole-speed-50-60hz.csv`, `ds-18-1000pt-latin-hypercube-parity-bench.csv` | Praktikum Python/Pandas, MATLAB, Excel, Gephi/NetworkX, & verifikasi riset |
| **82B. 6 JSON Schema Data Contracts (`Draft 2020-12`)** | `W6-SCH-001` – `W6-SCH-006` | `docs/media/science-datasets/schemas/`: `schema-component.json`, `schema-relationship.json`, `schema-stage.json`, `schema-scenario.json`, `schema-plant-config.json`, `schema-simulation-output.json` | Validasi CI/CD & IDE autocomplete atas seluruh file di `data/` dan `apps/api` |
| **82C. 6 Ready-to-Run Analytical Jupyter Notebooks** | `W6-IPY-001` – `W6-IPY-006` | `docs/media/notebooks-adv/`: `nb-01-francis-hill-chart-3d-surface.ipynb`, `nb-02-scenarios-a-f-tradeoff-analysis.ipynb`, `nb-03-water-hammer-joukowsky-transients.ipynb`, `nb-04-cavitation-sigma-safety-envelope.ipynb`, `nb-05-graph-topology-36-components-networkx.ipynb`, `nb-06-lcoe-carbon-displacement-economics.ipynb` | Modul komputasi ilmiah kampus (JupyterLab / Google Colab / VS Code) |

---

### KATEGORI 83: 12 Shader GLSL Lanjutan (`w6/`), 12 Koreografi Kamera JSON & 6 Kit Potong-Belah 3D-Print `.stl` (`30 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **83A. 12 Physics & Post-Processing GLSL Shaders** | `W6-SH6-001` – `W6-SH6-012` | `apps/web/public/shaders/w6/`: `denryu-xray-hologram-fresnel.glsl`, `denryu-section-cut-cap-hatch.glsl`, `denryu-water-refraction-snell.glsl`, `denryu-vortex-rope-helical.glsl`, `denryu-stator-rotating-mmf-field.glsl`, `denryu-copper-winding-eddy-heat.glsl`, `denryu-concrete-damp-seepage.glsl`, `denryu-blueprint-sobel-edge-post.glsl`, `denryu-bloom-energy-pulse-post.glsl`, `denryu-ssao-cavity-contact.glsl`, `denryu-grid-plinth-fade-rad.glsl`, `denryu-cavitation-vapor-bubbles.glsl` | `PlantScene.tsx`, `FlowVisualizers.tsx`, & `SubA`–`SubF` (`ShaderMaterial` Three.js) |
| **83B. 12 Camera & Animation Choreography Keyframe Packs** | `W6-CHR-001` – `W6-CHR-012` | `apps/web/public/data-packs/choreography/`: `choreo-stage-01-water-storage.json` … `choreo-stage-09-water-discharge.json`, `choreo-macro-francis-pit.json`, `choreo-macro-generator-airgap.json`, `choreo-macro-dam-to-grid-flyover.json` | `CameraRig` di `PlantScene.tsx:21–103` & `EnergyJourneyPage.tsx` (mode sinematik multi-waypoint) |
| **83C. 6 Educational Cross-Section Desk Cutaway 3D-Print Kits (`.stl`)** | `W6-STK-001` – `W6-STK-006` | `docs/media/3d-print/cutaway-kits/`: `print-cut-dam-intake-channel.stl`, `print-cut-francis-spiral-runner-pit.stl`, `print-cut-generator-stator-rotor-gap.stl`, `print-cut-draft-tube-elbow-diffuser.stl`, `print-cut-penstock-anchor-bellows.stl`, `print-cut-powerhouse-crane-bay.stl` | Alat peraga potong-belah cetak 3D FDM/SLA untuk meja praktikum & pameran |

---

### KATEGORI 84: 12 Lencana Gamifikasi LMS, 8 Kartu OpenGraph Sosial 3D & 6 Banner Lebar `4:1` (`26 file`)

| Kelompok | Range ID Aset | Daftar File Lengkap | Lokasi Pemasangan / Penggunaan |
| --- | --- | --- | --- |
| **84A. 12 LMS & Gamification Mastery Badges (`.svg`)** | `W6-BDG-001` – `W6-BDG-012` | `apps/web/public/images/badges-achievements/`: `badge-01-first-orbit-explorer.svg`, `badge-02-anatomy-36-complete.svg`, `badge-03-journey-9-stages.svg`, `badge-04-bep-sweet-spot-master.svg`, `badge-05-cavitation-avoider.svg`, `badge-06-sync-250rpm-ace.svg`, `badge-07-scenario-a-to-f-veteran.svg`, `badge-08-parity-1e6-verifier.svg`, `badge-09-quiz-50-perfect-score.svg`, `badge-10-black-start-commander.svg`, `badge-11-clean-energy-advocate.svg`, `badge-12-denryu-chief-engineer.svg` | Sistem pencapaian pelajar di `AppShell.tsx` / OpenBadges LMS (Moodle/Canvas) |
| **84B. 8 3D-Composited OpenGraph & Social Cards (`1200×630` `.png`)** | `W6-OGC-001` – `W6-OGC-008` | `docs/media/social-cards-w6/`: `og-w6-01-master-3000-ecosystem.png`, `og-w6-02-plant-anatomy-36-parts.png`, `og-w6-03-energy-journey-9-stages.png`, `og-w6-04-rust-wasm-simulator.png`, `og-w6-05-francis-runner-cutaway.png`, `og-w6-06-10-language-global-ed.png`, `og-w6-07-offline-html5-lab-suite.png`, `og-w6-08-open-source-engineering.png` | Meta tag `og:image` / `twitter:image` tiap rute & promosi rilis komunitas |
| **84C. 6 Wide `4:1` Portal & Documentation Banners (`1920×480` `.png`)** | `W6-BNR-001` – `W6-BNR-006` | `docs/media/banners-w6/`: `banner-w6-01-github-repo-hero.png`, `banner-w6-02-lms-moodle-course-header.png`, `banner-w6-03-university-lab-portal.png`, `banner-w6-04-museum-kiosk-marquee.png`, `banner-w6-05-api-developer-docs.png`, `banner-w6-06-renewable-energy-summit.png` | Header GitHub README, portal kelas LMS, kios museum, & dokumentasi API |

---

## 4. Matriks Pemasangan Cepat Berdasarkan Modul Codebase

| Modul Codebase DENRYU | Aset Gelombang 6 yang Dipasang di Sana |
| --- | --- |
| `apps/web/src/features/plant-anatomy/ComponentInspector.tsx` | **Tab `Relations`:** 36 `rel-edges/*.svg` (`Kat. 71A`). **Tab `Overview`:** 36 `elevations/elev-*.svg` (`Kat. 72A`). **Tab `Construction`:** 8 `micro-cutaways/*.glb` (`Kat. 69C`). **Header Audio:** 108 audio komponen `es/fr/de` (`Kat. 73`) |
| `apps/web/src/features/plant-anatomy/AnatomyToolbar.tsx` & `presets.ts` | 12 diagram frustum kamera `camera-diagrams/*.svg` (`Kat. 72B`) & 3 video mode runner (`Kat. 81B`) |
| `apps/web/src/components-3d/PlantScene.tsx`, `Powerhouse.tsx`, `FlowVisualizers.tsx` & `SubA`–`SubF` | 36 `xray-blueprints/*.glb` (`Kat. 69A`), 10 `protection-3d/*.glb` (`Kat. 69B`), 8 PBR `pbr-w6/` + 12 `nameplates/` + 8 `flow-normals/` (`Kat. 70`), 12 shader `shaders/w6/` + 12 koreografi kamera (`Kat. 83A–B`), & 24 SFX pabrik (`Kat. 77A`) |
| `apps/web/src/features/simulator/ControlDeck.tsx`, `SimulationCharts.tsx` & `GenerationSimulatorPage.tsx` | 13 kartu kontrol & 5 panduan baca grafik (`Kat. 74`), 12 studi kasus & 8 drill operator (`Kat. 76`), 12 alarm SCADA (`Kat. 77B`), & 6 video Skenario A–F 3D (`Kat. 81A`) |
| `apps/web/src/features/library/TechnicalLibraryPage.tsx` & `EngineeringInsightsPage.tsx` | 6 peta sub-graf domain relasi (`Kat. 71B`), 16 infografis proteksi ANSI/IEEE (`Kat. 75`), 7 kartu standar primer & 9 komparasi tipologi hidro (`Kat. 78`) |
| `apps/web/src/app/AppShell.tsx` & `docs/media/` | 12 lencana gamifikasi LMS (`Kat. 84A`), 16 modul praktikum & kunci dosen A4 PDF (`Kat. 79`), 12 widget HTML5 offline Pro (`Kat. 80`), 18 CSV + 6 JSON Schema + 6 `.ipynb` (`Kat. 82`), 6 kit potong-belah STL (`Kat. 83C`), & 14 kartu sosial/banner (`Kat. 84B–C`) |

---

## 5. Urutan Prioritas Produksi Gelombang 6 (`W6-P0` → `W6-P3`)

1. **`W6-P0` (Visualisasi 36 Relasi, 36 Elevasi, 12 Kamera & 18 Panduan Simulator — `108 file`):**
   - `Kat. 71` (`42`): 36 Relationship Edge Cards + 6 Domain Sub-Graph Maps.
   - `Kat. 72` (`48`): 36 Component Elevation Cards + 12 Camera Preset Diagrams.
   - `Kat. 74` (`18`): 13 ControlDeck Cards + 5 SimulationCharts/KPI Guides.
2. **`W6-P1` (3D X-Ray/Proteksi/Micro-Cutaway, PBR-w6/Nameplates/Flow-Normals, Proteksi ANSI, Studi Kasus & Standar — `150 file`):**
   - `Kat. 69` (`54`): 36 X-Ray Blueprint GLBs + 10 Protection 3D GLBs + 8 Micro-Cutaway GLBs.
   - `Kat. 70` (`44`): 8 PBR-w6 Sets (`24`) + 12 Nameplates/ISO Pipes + 8 Flow Normal Maps.
   - `Kat. 75` (`16`): 16 ANSI/IEEE Electrical Protection & Grid Transient Infographics.
   - `Kat. 76` (`20`): 12 World Hydro Case Studies + 8 Operator Emergency Drills JSONs.
   - `Kat. 78` (`16`): 7 Primary Standards Cards + 9 Hydropower Comparison Infographics.
3. **`W6-P2` (Audio Komponen `es/fr/de`, 36 SFX/SCADA Alarms, 12 Widget HTML5 Pro, 30 Dataset/Schema/Notebooks & 30 Shaders/Choreo/STL — `216 file`):**
   - `Kat. 73` (`108`): 36 `es` + 36 `fr` + 36 `de` Component Audio Briefs (`.mp3` `-16 LUFS`).
   - `Kat. 77` (`36`): 24 Plant Mechanical/Hydraulic SFX + 12 SCADA ISA-18.2 Alarms (`.ogg`).
   - `Kat. 80` (`12`): 12 Self-Contained Offline HTML5 Pro Interactive Simulators.
   - `Kat. 82` (`30`): 18 CSV Datasets + 6 JSON Schemas + 6 Jupyter Notebooks (`.ipynb`).
   - `Kat. 83` (`30`): 12 GLSL Shaders (`w6/`) + 12 Choreography JSONs + 6 Cutaway Desk STLs.
4. **`W6-P3` (16 Praktikum & Kunci Dosen PDF A4, 24 Klip Video WebGL & 26 Lencana/OG/Banner — `66 file`):**
   - `Kat. 79` (`16`): 8 Student Lab Worksheets + 8 Instructor Answer Key/Rubric A4 PDFs.
   - `Kat. 81` (`24`): 6 Scenario A–F 3D Demos + 3 Runner Mode Demos + 3 Energy Flow Clips (`.webm` + `.gif`).
   - `Kat. 84` (`26`): 12 Gamification Badges (`.svg`) + 8 3D OpenGraph Cards (`.png`) + 6 Wide `4:1` Banners (`.png`).

---

## 6. Checklist Validasi Kualitas Sebelum Pemasangan

- [ ] **Zero-Overlap Audit:** Seluruh 540 path file Gelombang 6 diverifikasi 0% tabrakan terhadap 2.500 file Gelombang 1–5 (total gabungan tepat **`3.040` file**).
- [ ] **Data Contract & Schema Integrity:** Seluruh 36 edge relasi, 12 preset kamera, 7 standar referensi, 18 CSV, 6 JSON Schema (`Draft 2020-12`), dan 6 `.ipynb` (nbformat v4) lolos validasi struktur penuh.
- [ ] **Offline Pro Widgets & Audio Standards:** Seluruh 12 widget `.html` bebas CDN eksternal (100% offline `file://`), seluruh 108 MP3 `es/fr/de` dinormalisasi `-16 LUFS`, dan seluruh 36 `.ogg` Opus 48 kHz valid durasi.
- [ ] **3D, Print & Visual QA:** Seluruh `.glb`, `.stl`, `.png`, `.svg`, `.pdf` A4, `.webm`, `.gif`, serta kartu OpenGraph & banner `4:1` dengan komposisi render 3D lolos pemeriksaan visual dan format otomatis.
- [ ] **License & Source Code Boundary:** Seluruh kategori 69–84 dicatat di `assets/ASSET_LICENSE_LOG.md` saat diproduksi, dan kode sumber aplikasi tetap 100% tidak tersentuh.
