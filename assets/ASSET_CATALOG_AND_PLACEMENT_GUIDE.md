# DENRYU — Katalog Aset Lengkap & Petunjuk Pemasangan (Asset Production & Placement Guide)

**Proyek:** DENRYU — Power Plant Anatomy & Energy Systems Explorer  
**Referensi Unit:** `denryu-hydro-unit-01` (PLTA Konvensional Storage · Turbin Francis Poros Vertikal · Generator Sinkron 24 Kutub · 50 Hz · 85 m Head · 60 m³/s · ~44,55 MW)  
**Cakupan Dokumen:** Daftar **seluruh aset** yang dapat dibuat secara terpisah (standalone) untuk meningkatkan kualitas visual, 3D, 2D, UI, audio, branding, dan edukasi proyek DENRYU, beserta **lokasi pemasangan eksak** di dalam kodebase saat fase integrasi nanti.  
**Catatan Ruang Lingkup:** Dokumen ini adalah petunjuk produksi & pemetaan aset. Pembuatan aset tidak mengubah kode aplikasi secara langsung hingga tahap pemasangan (mounting).

---

## Ringkasan Kondisi Aset Saat Ini & Celah Utama

Berdasarkan analisis menyeluruh seluruh kodebase (`apps/web/`, `data/`, `assets/`, `ASSET_GUIDELINES.md`, `DESIGN.md`, `PLANT_ANATOMY_SPEC.md`, `ENERGY_JOURNEY_SPEC.md`, `PRD.md`):

1. **3D Scene 100% Prosedural Tanpa Tekstur & Tanpa `.glb`:** Seluruh 36 komponen (`SubAReservoirDam.tsx` s.d. `SubFDischarge.tsx`), `Powerhouse.tsx`, dan `CutawayPlinth` di `PlantScene.tsx` masih berupa geometri Three.js prosedural dengan `MeshStandardMaterial` warna solid tanpa texture map (tanpa albedo/normal/roughness/AO). Padahal `apps/web/public/models/manifest.json` dan `plantModelLoader.ts` sudah menyiapkan slot `glbPath`, `nodeName` (`Node_Comp_*`), `explodeVector`, dan flag `lodSupported: true` untuk 6 komponen hero.
2. **Belum Ada Environment Map (HDRI / IBL):** `StudioLighting.tsx` hanya memakai 5 lampu dasar (`ambientLight`, `hemisphereLight`, 2× `directionalLight`, 1× `pointLight`), sehingga material logam tinggi (`metalness: 0.85–0.93` seperti Runner Francis, Main Shaft, dan Rotor) tampak kusam dan kurang tajam konturnya.
3. **VFX Aliran & Air Masih Primitif:** `FlowVisualizers.tsx` menggunakan `coneGeometry`, `sphereGeometry`, dan `torusGeometry` polos; air di `comp-reservoir`, `comp-tailrace`, dan `comp-downstream-channel` berupa bidang/kotak datar transparan tanpa normal/flow map atau shader.
4. **Dekorasi & Detail Industri Kosong:** Beberapa placeholder sudah ada di mesh (misal plat rating kosong di `SubEElectrical.tsx:332`, jendela oli di `SubDGenerator.tsx:190`, kubikel AVR di `SubDGenerator.tsx:354`, kiosk switchyard di `SubEElectrical.tsx:398`) tetapi belum memiliki tekstur decal/panel instrumen.
5. **Visual 2D & Edukasi Belum Dilengkapi Ilustrasi:** `PlantSchematic2DFallback.tsx` masih berupa `<rect>` sederhana; 36 komponen di `ComponentInspector.tsx`, 6 kartu subsistem di `OverviewPage.tsx`, 9 tahap di `EnergyJourneyPage.tsx`, 9 glosarium & 5 rumus di `TechnicalLibraryPage.tsx`, serta 6 skenario di `ControlDeck.tsx` belum memiliki thumbnail, blueprint 2D, atau diagram teknis khusus.
6. **Identitas Brand, PWA, SEO, & Font Offline Belum Ada:** `AppShell.tsx` memakai ikon generik Lucide `<Cpu />` sebagai logo; `apps/web/index.html` belum memiliki favicon, PWA manifest/icons, maupun OG/Twitter social cards; font (`Space Grotesk`, `Inter`, `JetBrains Mono`) masih bergantung pada Google Fonts CDN (belum self-hosted `.woff2` untuk mode 100% offline).
7. **Belum Ada Audio / Soundscape / Narasi:** Belum ada suara ambient turbin/generator/air, SFX kavitasi/aktuator/breaker, maupun voiceover untuk 9 tahap Energy Journey.

---

## Ringkasan Kuantitas Aset per Kategori

| No | Kategori Aset | Perkiraan Jumlah Aset | Format Utama |
|---:|---|---:|---|
| 1 | Model 3D — 36 Komponen Kanonik, Master Assembly, LOD & Sub-Part Modular | 63 aset | `.glb` (glTF 2.0 + Draco/Meshopt) |
| 2 | Model 3D — Lingkungan, Arsitektur Powerhouse & Props Dekoratif | 14 aset | `.glb` |
| 3 | PBR Material Texture Sets (Albedo, Normal, Roughness, Metalness, AO) | 22 set (~88 map) | `.ktx2` / `.png` (512–2048 px) |
| 4 | Environment Maps (HDRI / IBL) & Pencahayaan Studio | 5 aset | `.hdr` / `.exr` / `.png` |
| 5 | Tekstur VFX, Partikel, LUT & Custom GLSL Shaders | 16 aset | `.png` / `.ktx2` / `.glsl` |
| 6 | 3D Industrial Decals, Nameplates, Panel Instrumen & Signage | 13 aset | `.png` (transparan) / `.svg` |
| 7 | Visual 2D — Upgrade 2D Schematic, 36 Thumbnail, 36 Blueprint, Subsistem & Stage | 95 aset | `.svg` / `.webp` / `.png` |
| 8 | Diagram Edukatif Technical Library, Failure Modes & Skenario Simulator | 28 aset | `.svg` / `.png` |
| 9 | Branding DENRYU, Favicon, PWA Icons, Social/OG Cards & Font Offline | 27 aset | `.svg` / `.png` / `.ico` / `.woff2` / `.webmanifest` |
| 10 | Custom Technical SVG Icon Pack & UI State Graphics | 92 aset | `.svg` |
| 11 | Audio — Soundscape Fisika Dinamis, Simulator SFX, UI SFX & Voiceover 9 Tahap | 26 aset | `.ogg` / `.mp3` |
| 12 | Media Dokumentasi, Showcase Animasi, Poster Cetak & Template Laporan | 10 aset | `.webm` / `.mp4` / `.svg` / `.pdf` / `.png` |
| | **TOTAL KESELURUHAN** | **~411 aset (477+ file jika termasuk tiap peta PBR)** | |

---

## Standar Teknis Wajib untuk Semua Aset (Aturan `ASSET_GUIDELINES.md` & `DESIGN.md`)

Sebelum membuat aset apa pun, pastikan mematuhi kontrak proyek:

1. **Sistem Koordinat 3D:** Right-handed Three.js / glTF (`+Y` = Atas, `+X` = Hilir dari bendungan menuju tailrace/switchyard, `+Z` = Lebar lateral powerhouse).
2. **Skala & Titik Origin:** `1.0 unit = 1.0 meter`. Origin `[0, 0, 0]` berada tepat pada sumbu vertikal poros turbin di **centerline horizontal Francis Runner (`Y = 0`)**.
3. **Aturan Pivot:**
   - Komponen berputar (`comp-runner`, `comp-runner-blades`, `comp-main-shaft`, `comp-rotor`, `comp-field-winding`): pivot wajib tepat di `(0, y_local, 0)` agar rotasi sumbu `-Y` tidak goyang (drift).
   - `comp-guide-vanes`: tiap bilah wicket gate (20 buah) memiliki pivot tepat pada **sumbu trunnion stem** vertikalnya agar dapat berputar serempak mengikuti `guideVaneOpeningPct`.
   - Casing/Shell yang bisa explode & section cut (`comp-dam`, `comp-penstock`, `comp-spiral-casing`, `comp-draft-tube`, `comp-stator`, `comp-generator-housing`, `comp-step-up-transformer`): wajib manifold watertight berdinding tebal (ketebalan dinding nyata) atau mendukung `DoubleSide` agar clipping plane X/Y/Z bersih tanpa artefak berongga.
4. **Identitas Node Deterministik (`glTF extras`):** Setiap root node komponen di `.glb` wajib memiliki nama tepat sesuai `nodeName` (`Node_Comp_*`) dan custom property `extras.componentId = "comp-..."`.
5. **Budget Performa 3D:**
   - Desktop: `<= 180.000` segitiga aktif (seluruh plant), `<= 90` draw calls, total payload `.glb` terkompresi `<= 12 MB` (`<= 4 MB` initial hero shell), tekstur `<= 1024×1024` (maks `2048×2048` untuk dam/terrain).
   - Mobile / LOD1: `<= 75.000` segitiga, `<= 60` draw calls, total `.glb <= 6 MB`, tekstur `<= 512×512`.
6. **Palet Warna Kanonik (`DESIGN.md`):**
   - Canvas/Sky: `#0B1016` · Surface: `#151E27` · Elevated: `#202C37` · Border: `#2B3B4A`
   - Text: `#EEF4F8` (primary), `#9FB1C2` (secondary), `#697D91` (muted)
   - Accent: `#36C5D9` (Cyan / Selection / Mechanical), `#2589D8` (Water Blue), `#F5B942` (Energy Yellow / Torque / AC)
   - Status: `#32C786` (Success/BEP), `#F59E0B` (Warning/Cavitation), `#EF4444` (Error/Deficit)
   - Material 3D: Concrete `#6D7680` (r 0.88, m 0.05), Plinth `#1B242E` (r 0.95, m 0), Penstock Steel `#3D4E5E` (r 0.45, m 0.78), Spiral/Draft Steel `#4E5E6E` (r 0.42, m 0.82), Runner Stainless `#B6C4D1` (r 0.24, m 0.92), Vanes `#7E8F9F` (r 0.32, m 0.88), Stator/Housing `#2B3540` (r 0.55, m 0.60), Copper `#B86B35` / `#C4773B` (m 0.75–0.88), Rotor Steel `#8C9BA8` (r 0.30, m 0.90).
   - **Anti-Pattern (Dilarang):** Neon cyberpunk berlebihan, gradien pelangi generik, pencahayaan baked yang bertabrakan dengan lighting dinamis Three.js.
7. **Lisensi & Audit Wajib:** Hanya **Original**, **CC0**, **CC-BY 4.0**, **MIT**, atau **Apache 2.0**. Dilarang `CC-BY-NC` atau CAD OEM tanpa izin. Setiap aset eksternal wajib dicatat di `assets/ASSET_LICENSE_LOG.md` dan `data/reference-data/glossary-and-refs.json` (`assetCredits`).

---

## Struktur Folder Target Aset (Saat Produksi & Persiapan Pemasangan)

```text
assets/                                    # File sumber master (Blender .blend, Figma/SVG master, WAV, PSD)
├── ASSET_LICENSE_LOG.md                   # Log lisensi wajib (sudah ada)
├── ASSET_CATALOG_AND_PLACEMENT_GUIDE.md   # Dokumen petunjuk ini
├── source-3d/                             # Master .blend / CAD parametric scripts
├── source-2d/                             # Master diagram vector & poster print
└── source-audio/                          # Master WAV sebelum kompresi OGG/MP3

apps/web/public/                           # Aset runtime siap saji (dipasang/diakses via BASE_URL)
├── favicon.svg / favicon.ico / apple-touch-icon.png / site.webmanifest
├── icons/                                 # PWA icons & custom SVG icon pack
├── social/                                # og-image.png, twitter-card.png
├── fonts/                                 # Self-hosted .woff2 (Space Grotesk, Inter, JetBrains Mono)
├── models/
│   ├── manifest.json                      # Sudah ada (mapping 36 componentId)
│   ├── denryu-unit-01.glb                 # Master plant assembly GLB
│   ├── components/                        # 36 individual GLB + LOD0/LOD1 variants
│   ├── parts/                             # Sub-part instanced & modular GLB
│   └── environment/                       # Powerhouse, plinth, valley, auxiliary props GLB
├── textures/
│   ├── pbr/                               # 22 PBR material texture sets (.ktx2 / .png)
│   ├── vfx/                               # Water normal/flow maps, particles, LUTs
│   └── decals/                            # Nameplates, panel AVR, signage, datum rulers
├── env/                                   # Studio HDRI / IBL reflection maps (.hdr / .exr)
├── images/
│   ├── components/                        # 36 render thumbnail komponen (.webp)
│   ├── blueprints/                        # 36 diagram potongan 2D komponen (.svg)
│   ├── subsystems/                        # 6 cover subsistem (.webp)
│   ├── stages/                            # 9 ilustrasi tahap Energy Journey (.svg/.webp)
│   ├── library/                           # 9 diagram glosarium + 5 infografis rumus + 8 failure modes
│   ├── scenarios/                         # 6 thumbnail skenario simulator A-F
│   ├── schematics/                        # Upgrade 2D fallback SVG, SLD, HGL/EGL
│   ├── brand/                             # Logo DENRYU (mark, lockup, watermark)
│   └── ui/                                # Empty state, spinner, error, fallback illustrations
└── audio/
    ├── ambient/                           # 8 loop ambient fisika
    ├── sfx/                               # 9 efek suara simulator & UI
    └── voiceover/                         # 9 klip narasi Energy Journey (en/id)

docs/media/                                # Showcase GIF/WebM, README banner, print poster PDF/PNG
```

---

## KATEGORI 1: Model 3D Utama — 36 Komponen Kanonik, Master Assembly, LOD & Sub-Part Modular

### 1A. Master Assembly & Paket LOD Hero (`lodSupported: true` di `manifest.json`)

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-M01` | `apps/web/public/models/denryu-unit-01.glb` | glTF 2.0 `.glb` (Draco/Meshopt), `<= 12 MB`, `<= 180k tris`, berisi seluruh 36 node `Node_Comp_*` + `extras.componentId` | Master assembly seluruh fasilitas PLTA DENRYU terintegrasi dalam satu file koordinat global `[0,0,0]` | Langsung dirujuk oleh `apps/web/public/models/manifest.json` (`"glbPath": "models/denryu-unit-01.glb"`) dan loader `apps/web/src/components-3d/loaders/plantModelLoader.ts` (`getPublicModelUrl`) |
| `3D-M02` | `apps/web/public/models/denryu-unit-01-lod1.glb` | `.glb` terkompresi, `<= 6 MB`, `<= 75k tris` | Versi hemat poligon seluruh plant untuk mobile & GPU low-power | `PlantScene.tsx` / `plantModelLoader.ts` saat layar mobile atau mode low-power (`ASSET_GUIDELINES.md` §7) |
| `3D-LOD01` | `apps/web/public/models/components/comp-spiral-casing-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~14k tris`, LOD1 `~5k tris`, berdinding tebal + cutaway | Detail tinggi rumah keong (volute 360° meruncing, sambungan segmen las pelat baja, baut flens, leher inlet) | `SubCTurbine.tsx` (`Node_Comp_SpiralCasing`), `manifest.json` (`lodSupported: true`), Stage 04 & Runner Flow/Section Mode |
| `3D-LOD02` | `apps/web/public/models/components/comp-runner-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~16k tris`, LOD1 `~6k tris`, pivot `(0,0,0)` | Detail tinggi Francis Runner (upper crown, lower shroud band dengan alur labyrinth seal, nose cone, 12 baut kopling flens) | `SubCTurbine.tsx` (`Node_Comp_Runner`), `manifest.json` (`lodSupported: true`), 5-Mode Francis Runner Inspector |
| `3D-LOD03` | `apps/web/public/models/components/comp-runner-blades-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~22k tris` (atau instanced), LOD1 `~8k tris`, pivot `(0,0,0)` | 15 sudu Francis lengkung ganda 3D (NURBS/swept radial-to-axial twist, leading edge tumpul, trailing edge tipis, fillet akar crown & band) | `SubCTurbine.tsx` (`Node_Comp_RunnerBlades`), `manifest.json` (`lodSupported: true`), mode `blade_inspection` & `water_flow` |
| `3D-LOD04` | `apps/web/public/models/components/comp-rotor-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~18k tris`, LOD1 `~7k tris`, pivot `(0,9.8,0)` | Detail tinggi rotor 24 kutub (hub tempa, 8 lengan spider, rim laminasi bertumpuk, 24 pole body, pole shoe dengan batang damper tembaga, sirip kipas atas/bawah) | `SubDGenerator.tsx` (`Node_Comp_Rotor`), `manifest.json` (`lodSupported: true`), Stage 06 & Simulator 3D |
| `3D-LOD05` | `apps/web/public/models/components/comp-stator-winding-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~15k tris`, LOD1 `~5k tris` | Detail tinggi lilitan armature stator (72 batang Roebel tembaga di slot + anyaman keranjang involute end-turn atas/bawah + cincin pengikat & tali pengikat) | `SubDGenerator.tsx` (`Node_Comp_StatorWinding`), `manifest.json` (`lodSupported: true`), Stage 06 cutaway generator |
| `3D-LOD06` | `apps/web/public/models/components/comp-step-up-transformer-lod0.glb` & `...-lod1.glb` | `.glb`, LOD0 `~14k tris`, LOD1 `~5k tris`, tanki cutaway | Detail tinggi GSU Transformer (tangki + stiffener, inti 3-kaki baja silikon, kumparan tembaga primer Δ / sekunder Y, 2 bank radiator bersirip + kipas ONAF, tangki konservator + pipa Buchholz, 3 bushing HV, 3 bushing LV, bak penampung oli) | `SubEElectrical.tsx` (`Node_Comp_StepUpTransformer`), `manifest.json` (`lodSupported: true`), Stage 07 Voltage Transformation |

### 1B. 36 Model 3D Individual per Komponen Kanonik (Modular Drop-in Replacement)

> Seluruh 36 aset di bawah memiliki `extras.componentId`, `nodeName`, `explodeVector`, dan `basePosition` eksak untuk menggantikan mesh prosedural di `SubA`–`SubF` tanpa mengubah logika interaksi aplikasi.

#### Subsistem A — Reservoir & Dam (`sub-reservoir-dam` → `SubAReservoirDam.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-A01` | `models/components/comp-reservoir.glb` (`Node_Comp_Reservoir`) | Cutaway: Ya · Explode: `[0,0,0]` · R: `35 m` · Pos: `[-58,39,0]` | Volume air waduk cutaway berbentuk irisan lembah (elevasi muka air `Y=86 m`), permukaan atas terpisah untuk shader riak air, dinding batas riprap tepi | `SubAReservoirDam.tsx:224`, `Stage 01 Water Storage`, `Stage 02` (transparan `0.35`), `OverviewPage` hero |
| `3D-A02` | `models/components/comp-dam.glb` (`Node_Comp_Dam`) | Cutaway: Ya · Explode: `[0,0,0]` · R: `32 m` · Pos: `[0,0,0]` · Manifold tebal | Bendungan gravitasi beton bertangga (`140 m` lebar, puncak `Y=92 m`), blok monolit + sambungan vertical waterstop, galeri inspeksi/drainase internal (terlihat saat Section Cut!), jalan puncak, parapet, tiang lampu puncak, fondasi toe plinth | `SubAReservoirDam.tsx:258`, `Stage 01`, `Section Cut` X/Y/Z di `PlantAnatomyPage` |
| `3D-A03` | `models/components/comp-water-intake.glb` (`Node_Comp_WaterIntake`) | Cutaway: Tidak · Explode: `[0,0,0]` · R: `6 m` · Pos: `[-32.5,62,-6]` | Mulut intake beton terendam berbentuk bellmouth melebar mulus, pilar pemisah beton, slot panduan stoplog, saluran ventilasi udara di belakang gate | `SubAReservoirDam.tsx:332`, `Stage 02 Water Intake`, kamera `cam-preset-intake-submerged` |
| `3D-A04` | `models/components/comp-trash-rack.glb` (`Node_Comp_TrashRack`) | Cutaway: Tidak · Explode: `[-4,0,0]` · R: `3.5 m` · Pos: `[-35.6,62,-6]` | Rangka baja struktural penahan sampah + kisi batang profil teardrop/datar vertikal baja galvanis + panduan dudukan beton & rel pembersih rake | `SubAReservoirDam.tsx:351`, `Stage 02 Water Intake`, `Explode` mundur ke `-X` |
| `3D-A05` | `models/components/comp-intake-gate.glb` (`Node_Comp_IntakeGate`) | Cutaway: Tidak · Explode: `[0,12,0]` · R: `4.5 m` · Pos: `[-28.5,65,-6]` | Daun pintu baja berusuk horizontal + seal karet J-seal, batang angkat vertikal ke puncak dam, rumah hoist hidrolik di puncak bendungan + katup bypass pengisian | `SubAReservoirDam.tsx:380`, `Stage 02 Water Intake`, `Explode` naik `+Y` |
| `3D-A06` | `models/components/comp-spillway.glb` (`Node_Comp_Spillway`) | Cutaway: Tidak · Explode: `[0,0,0]` · R: `18 m` · Pos: `[-16,40,16]` | Pelimpah ogee 3 bay, dinding pengarah (training walls), pilar puncak, 3 pintu radial Tainter melengkung + lengan trunnion, jembatan hoist, saluran luncur, flip bucket, dan kolam olak (stilling basin) dengan blok pemecah energi (baffle blocks) | `SubAReservoirDam.tsx:429`, `Stage 01` konteks banjir, `OverviewPage` |

#### Subsistem B — Water Conveyance (`sub-water-conveyance` → `SubBConveyance.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-B01` | `models/components/comp-headrace.glb` (`Node_Comp_Headrace`) | Cutaway: Ya · Explode: `[0,2,0]` · R: `6 m` · Pos: `[-23.5,62,-4]` | Segmen saluran hantar beton bertulang berdinding tebal (bagian atas dapat transparan saat cutaway) menghubungkan pintu intake ke terowongan tekan | `SubBConveyance.tsx:62`, `Stage 03 Water Conveyance`, `cam-preset-conveyance-profile` |
| `3D-B02` | `models/components/comp-pressure-tunnel.glb` (`Node_Comp_PressureTunnel`) | Cutaway: Ya · Explode: `[0,2,0]` · R: `7 m` · Pos: `[-17.2,62,-1]` | Terowongan tekan bawah tanah berlapis beton bertulang + cincin transisi baja + irisan potongan selubung batuan gunung di sekelilingnya | `SubBConveyance.tsx:79`, `Stage 03 Water Conveyance` (transparan untuk aliran) |
| `3D-B03` | `models/components/comp-surge-tank.glb` (`Node_Comp_SurgeTank`) | Cutaway: Ya · Explode: `[0,6,0]` · R: `9 m` · Pos: `[-15,78,0]` | Menara tangki pendatar silinder vertikal (`32 m` tinggi) dengan dinding cutaway + ruang ekspansi atas + kolom air internal setinggi muka waduk + rim ventilasi puncak | `SubBConveyance.tsx:96`, `Stage 03 Water Conveyance`, edukasi water-hammer |
| `3D-B04` | `models/components/comp-penstock.glb` (`Node_Comp_Penstock`) | Cutaway: Ya · Explode: `[0,2.5,0]` · R: `22 m` · Pos: `[0,0,0]` | Pipa pesat baja miring bertekanan tinggi melengkung mulus dari surge tank ke valve pit, dilengkapi 8+ cincin pengaku (stiffener rings), sambungan ekspansi berflens & baut, 2 blok angkur beton (anchor blocks) & dudukan pelana (saddles) | `SubBConveyance.tsx:138`, `Stage 03 Water Conveyance`, `OverviewPage` |
| `3D-B05` | `models/components/comp-main-inlet-valve.glb` (`Node_Comp_MainInletValve`) | Cutaway: Tidak · Explode: `[0,0,3.5]` · R: `3 m` · Pos: `[-4.8,0,0]` | Katup masuk utama tipe kupu-kupu (butterfly) / spherical: bodi baja cor berflens, cakram lensa hidrodinamik internal, poros trunnion, silinder servomotor hidrolik, lengan pemberat darurat (counterweight), dan pipa bypass penyama tekanan | `SubBConveyance.tsx:179`, `Stage 03`, transisi menuju `comp-spiral-casing` |

#### Subsistem C — Turbine (`sub-turbine` → `SubCTurbine.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-C01` | `models/components/comp-spiral-casing.glb` (`Node_Comp_SpiralCasing`) | LOD · Cutaway: Ya (`0.22`) · Explode: `[-2.8,0,0]` · R: `5.2 m` | Rumah keong (volute) spiral 360° yang menyempit realistis dari segmen pelat baja las (lobster-back sections), flens inlet penghubung MIV, manhole inspeksi, dan sambungan ke stay ring | `SubCTurbine.tsx:294`, `Stage 04`, `Runner Water-Flow Mode`, `GenerationSimulatorPage` (transparan) |
| `3D-C02` | `models/components/comp-stay-vanes.glb` (`Node_Comp_StayVanes`) | Cutaway: Tidak · Explode: `[0,2.5,0]` · R: `2.8 m` · Pos: `[0,0,0]` | Cincin stay ring atas & bawah berat yang dihubungkan 16 pilar hydrofoil tetap (stay vanes) penahan beban struktur spiral casing & generator | `SubCTurbine.tsx:332`, `Stage 04 Turbine Conversion`, `Exploded View` |
| `3D-C03` | `models/components/comp-guide-vanes.glb` (`Node_Comp_GuideVanes`) | Cutaway: Tidak · Explode: `[0,1.5,0]` · R: `2.3 m` · Pivot per bilah | 20 bilah wicket gate hydrofoil baja tahan karat berporos trunnion, tuas penggerak + shear pin, cincin pengatur atas (regulating ring), dan 2 silinder servomotor pengatur bukaan | `SubCTurbine.tsx:362`, animasi real-time dari `guideVaneOpeningPct` di `GenerationSimulatorPage` & `Stage 04` |
| `3D-C04` | `models/components/comp-runner.glb` (`Node_Comp_Runner`) | LOD · Hero 5-Mode · Explode: `[0,-3.2,0]` · R: `1.8 m` · Pivot `(0,0,0)` | Struktur utama Francis Runner (tanpa sudu atau berpasangan): upper crown dengan flens kopling + 12 baut, lower shroud band dengan alur cincin labirin (labyrinth seals), dan nose cone hidrodinamik bawah | `SubCTurbine.tsx:390`, 5-Mode Runner Inspector, `Stage 04`, `GenerationSimulatorPage` (berputar `-Y`) |
| `3D-C05` | `models/components/comp-runner-blades.glb` (`Node_Comp_RunnerBlades`) | LOD · Hero 5-Mode · Explode: `[0,-4.2,0]` · R: `1.5 m` · Pivot `(0,0,0)` | Susunan 15 sudu Francis lengkung ganda (3D twisted mixed-flow: masuk radial pada leading edge, keluar aksial pada trailing edge), dengan 1 hero blade ber-UV/material terpisah untuk highlight mode `blade_inspection` | `SubCTurbine.tsx:441`, mode `blade_inspection` & `water_flow`, `Stage 04`, `GenerationSimulatorPage` |
| `3D-C06` | `models/components/comp-main-shaft.glb` (`Node_Comp_MainShaft`) | Cutaway: Tidak · Explode: `[0,2,0]` · R: `4.5 m` · Pos: `[0,5.2,0]` | Poros vertikal baja tempa (`9.6 m`), flens kopling bawah (ke runner), flens kopling tengah berbaut tegang, sleeve seal poros turbin, alur pasak (keyway), dan jurnal bantalan mengilap | `SubCTurbine.tsx:481`, `Stage 05 Mechanical Transmission`, `cam-preset-shaft-coupling` |
| `3D-C07` | `models/components/comp-draft-tube.glb` (`Node_Comp_DraftTube`) | Cutaway: Ya · Explode: `[0,-2.5,0]` · R: `6 m` · Pos: `[0,0,0]` | Kerucut atas berlapis baja tahan karat (stainless throat liner) dengan pintu akses inspeksi, menyambung ke siku 90° beton yang melebar mulus dari penampang lingkaran ke persegi panjang horizontal | `SubCTurbine.tsx:510`, `Stage 04` & `Stage 09 Water Discharge`, `Section Cut` |

#### Subsistem D — Generator (`sub-generator` → `SubDGenerator.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-D01` | `models/components/comp-rotor.glb` (`Node_Comp_Rotor`) | LOD · Explode: `[0,5.2,0]` · R: `3.2 m` · Pos: `[0,9.8,0]` · Pivot `(0,9.8,0)` | Rotor kutub menonjol 24 kutub: hub baja tempa, 8 lengan spider radial berusuk, rim baja laminasi bertumpuk, 24 badan kutub + sepatu kutub (pole shoes) lengkap dengan batang damper tembaga & kipas ventilasi | `SubDGenerator.tsx:210`, `Stage 06 Electrical Generation`, `GenerationSimulatorPage` (rotasi sinkron) |
| `3D-D02` | `models/components/comp-stator.glb` (`Node_Comp_Stator`) | Cutaway: Ya (270° terbuka atau clipping) · Explode: `[0,0,0]` · R: `3.8 m` | Rangka baja silinder berusuk eksternal (24 rusuk vertikal) + 6 paket tumpukan inti baja silikon terlaminasi dipisah saluran ventilasi radial + alur 72 slot internal & baut penjepit (through-bolts) | `SubDGenerator.tsx:249`, `Stage 06 Electrical Generation`, `cam-preset-generator-hall` |
| `3D-D03` | `models/components/comp-field-winding.glb` (`Node_Comp_FieldWinding`) | Explode: `[0,5.8,0]` · R: `3 m` · Pos: `[0,9.8,0]` · Pivot `(0,9.8,0)` | 24 kumparan lilitan tembaga datar (edge-wound copper strap coils) melilit tiap badan kutub rotor, lengkap dengan kerah isolasi epoxy-mica & penyangga antar-kutub (inter-pole V-braces) | `SubDGenerator.tsx:237`, berputar bersama `comp-rotor` di `Stage 06` & Simulator |
| `3D-D04` | `models/components/comp-stator-winding.glb` (`Node_Comp_StatorWinding`) | LOD · Explode: `[0,1.4,0]` · R: `3.3 m` · Pos: `[0,9.8,0]` | 72 batang tembaga Roebel di dalam slot stator + anyaman kepala lilitan (diamond basket involute end-turns) atas & bawah + cincin pengikat isolasi & bus ring fasa | `SubDGenerator.tsx:275`, `Stage 06 Electrical Generation` |
| `3D-D05` | `models/components/comp-excitation-system.glb` (`Node_Comp_ExcitationSystem`) | Explode: `[0,1.8,-3]` · R: `2.5 m` · Pos: `[0,12.1,0]` | Perakitan ganda: (1) cincin selip tembaga (slip rings) + rumah sikat karbon & kanopi di puncak poros, dan (2) 3 lemari kubikel AVR digital + jembatan thyristor + pemutus DC di lantai generator | `SubDGenerator.tsx:326`, `Stage 06 Electrical Generation` |
| `3D-D06` | `models/components/comp-bearings.glb` (`Node_Comp_Bearings`) | Explode: `[0,3,0]` · R: `2.4 m` · Pos: `[0,6.8,0]` | Braket bantalan spider 6 lengan, bak oli baja (oil pot), cincin thrust runner collar, 8–12 sepatu tilting-pad berlapis Babbitt, koil pendingin oli tembaga, dan jendela indikator level oli | `SubDGenerator.tsx:178`, `Stage 05 Mechanical Transmission` |
| `3D-D07` | `models/components/comp-cooling-system.glb` (`Node_Comp_CoolingSystem`) | Explode: `[0,0,-3.5]` · R: `4.2 m` · Pos: `[0,9.8,0]` | 5–6 bank radiator penukar panas udara-ke-air bersirip di sekeliling luar rangka stator, lengkap dengan manifold pipa air dingin (biru) & air panas (oranye), katup kontrol, dan header kolektor | `SubDGenerator.tsx:297`, `Stage 06 Electrical Generation` |
| `3D-D08` | `models/components/comp-generator-housing.glb` (`Node_Comp_GeneratorHousing`) | Cutaway: Ya (`0.16`) · Explode: `[0,7.5,0]` · R: `4.8 m` · Pos: `[0,9.8,0]` | Selubung barel generator beton/baja silinder dengan dek atas berbuka hatch inspeksi, pintu akses ber-interlock, pita aksen keselamatan cyan, dan kisi akustik | `SubDGenerator.tsx:381`, `Stage 05` & `Stage 06` (menjadi transparan `0.16`) |

#### Subsistem E — Electrical Transmission (`sub-electrical-transmission` → `SubEElectrical.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-E01` | `models/components/comp-generator-terminal.glb` (`Node_Comp_GeneratorTerminal`) | Explode: `[0,0,0]` · R: `2.2 m` · Pos: `[3.9,9.6,-2.2]` | Kotak terminal aluminium non-magnetik di sisi luar barel generator, 3 bushing porselen fasa + 3 ring current transformer (CT), plat flag tembaga berlapis perak, dan pelat peringatan | `SubEElectrical.tsx:163`, `Stage 06` & `Stage 07` |
| `3D-E02` | `models/components/comp-busbar.glb` (`Node_Comp_Busbar`) | Explode: `[0,1.5,0]` · R: `4.5 m` · Pos: `[8.6,9.8,-6.4]` | 3 saluran bus fasa terisolasi (IPB — Isolated Phase Bus Ducts) silinder aluminium paralel, flens sambungan ekspansi fleksibel, isolator penyangga internal, dan rangka kaki penopang baja | `SubEElectrical.tsx:188`, `Stage 07 Voltage Transformation` |
| `3D-E03` | `models/components/comp-circuit-breaker.glb` (`Node_Comp_CircuitBreaker`) | Explode: `[0,2.2,0]` · R: `2.5 m` · Pos: `[8.6,9.5,-6.4]` | Generator Circuit Breaker (GCB) 3 kutub inline: 3 tangki interrupter SF6/vakum horizontal berflens, kabinet mekanisme pegas-hidrolik bawah, CT terintegrasi, dan kapasitor surja | `SubEElectrical.tsx:224`, `Stage 07 Voltage Transformation`, animasi status sinkronisasi |
| `3D-E04` | `models/components/comp-step-up-transformer.glb` (`Node_Comp_StepUpTransformer`) | LOD · Cutaway: Ya · Explode: `[0,0,0]` · R: `4.5 m` · Pos: `[14.5,8.2,-11.5]` | GSU 3-fasa lengkap: bak beton penampung oli & kisi api, tangki baja berusuk (cutaway menampilkan inti 3-kaki & kumparan tembaga), 2 bank radiator bersirip + kipas pendingin ONAF, tangki konservator + relai Buchholz, 3 bushing HV miring, 3 bushing LV, pelat rating | `SubEElectrical.tsx:254`, `Stage 07`, `cam-preset-transformer-bay` |
| `3D-E05` | `models/components/comp-switchyard.glb` (`Node_Comp_Switchyard`) | Explode: `[0,0,0]` · R: `9 m` · Pos: `[25.5,6.4,-12]` | Gardu induk AIS outdoor: alas kerikil pentanahan, portal gantry baja kisi + puncak kawat petir, 3× surge arrester + grading ring, 3× SF6 live-tank breaker, 3× centre-break disconnector, 3× CT berkepala tangki, bus tubular aluminium, isolator tarik, kiosk relai, pagar keliling | `SubEElectrical.tsx:341`, `Stage 08 Power Transmission`, `cam-preset-switchyard-grid` |
| `3D-E06` | `models/components/comp-transmission-line.glb` (`Node_Comp_TransmissionLine`) | Explode: `[0,0,0]` · R: `18 m` · Pos: `[0,0,0]` | Menara kisi baja suspensi (steel lattice pylon) di `[34.5,6.1,-12]` lengkap dengan fondasi beton, lengan silang (cross-arms), string isolator gantung 3 fasa, 3 kabel katenari ACSR, dan kawat petir atas (OPGW) | `SubEElectrical.tsx:411`, `Stage 08 Power Transmission` |
| `3D-E07` | `models/components/comp-electrical-grid.glb` (`Node_Comp_ElectricalGrid`) | Explode: `[0,0,0]` · R: `8 m` · Pos: `[58.5,11.5,-12]` | Menara terminal dead-end interkoneksi grid + 2 menara koridor menjauh menuju horizon, string isolator, bentangan katenari lanjutan, dan suar indikator sinkronisasi grid hijau (`#32C786`) | `SubEElectrical.tsx:442`, `Stage 08 Power Transmission` |

#### Subsistem F — Discharge (`sub-discharge` → `SubFDischarge.tsx`)

| ID Aset | File Target & `nodeName` | Spesifikasi & Flag | Deskripsi Detail Geometri | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-F01` | `models/components/comp-draft-tube-outlet.glb` (`Node_Comp_DraftTubeOutlet`) | Explode: `[0,0,0]` · R: `5 m` · Pos: `[12.5,-5.2,0]` | Portal keluar beton bertulang kembar terendam di kaki hilir powerhouse, pilar pemisah hidrodinamik tengah (splitter pier), alur slot stoplog baja, dan dek hoist monorail untuk pemasangan stoplog | `SubFDischarge.tsx:28`, `Stage 09 Water Discharge`, `cam-preset-tailrace-exit` |
| `3D-F02` | `models/components/comp-tailrace.glb` (`Node_Comp_Tailrace`) | Cutaway: Ya (`0.50`) · Explode: `[0,0,0]` · R: `14 m` · Pos: `[26,-5.6,2]` | Saluran pembuang terbuka berdinding beton pengarah (training walls) pemisah aliran turbin & spillway, perkuatan tebing riprap, volume air tenang, dan papan duga muka air hilir (tailwater staff gauge) | `SubFDischarge.tsx:58`, `Stage 09 Water Discharge` |
| `3D-F03` | `models/components/comp-downstream-channel.glb` (`Node_Comp_DownstreamChannel`) | Explode: `[0,0,0]` · R: `16 m` · Pos: `[52,-6.1,2]` | Kanal sungai hilir alami keluar dari plinth diorama, kontur dasar sungai berbatu, perkuatan riprap tebing, stasiun ukur ekologi aliran sungai, dan permukaan air sungai | `SubFDischarge.tsx:89`, `Stage 09 Water Discharge`, `OverviewPage` |

### 1C. 14 Sub-Part 3D Modular & Unit Instancing (Untuk Animasi Presisi & Optimasi Draw Call)

| ID Aset | File Target | Jumlah Instansi / Animasi | Deskripsi Sub-Part | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-P01` | `models/parts/part-francis-blade-single.glb` | 15× instansi / 1 hero blade | Satu sudu Francis NURBS presisi tinggi (sisi pressure & suction terpisah, profil NACA) | `SubCTurbine.tsx:444` (`comp-runner-blades`, Blade Close-Up highlight) |
| `3D-P02` | `models/parts/part-guide-vane-unit.glb` | 20× instansi, pivot di trunnion | Satu bilah wicket gate + batang trunnion atas/bawah + lengan tuas & shear pin | `SubCTurbine.tsx:249` (`guideVanesRef`, animasi `guideVaneOpeningPct`) |
| `3D-P03` | `models/parts/part-stay-vane-unit.glb` | 16× instansi statis | Satu pilar hydrofoil stay vane + fillet pengelasan atas-bawah | `SubCTurbine.tsx:233` (`stayVanesRef`) |
| `3D-P04` | `models/parts/part-rotor-pole-unit.glb` | 24× instansi berputar | Satu kutub menonjol rotor (pole body + laminasi pole shoe + batang damper tembaga + lilitan field coil) | `SubDGenerator.tsx:94` (`polesRef`, `poleShoesRef`, `fieldCoilsRef`) |
| `3D-P05` | `models/parts/part-stator-roebel-bar.glb` | 72× instansi statis | Satu pasang batang Roebel tembaga + pasak slot fiberglass + involute end-turn | `SubDGenerator.tsx:119` (`statorBarsRef`, `endTurnsRef`) |
| `3D-P06` | `models/parts/part-insulator-shed-post.glb` | Dipakai ulang >40× | Unit isolator porselen bergelombang (shed stack + metal end fitting + grading ring opsional) | `structural.tsx:124` (`Insulator` di terminal, GSU, switchyard, pylon) |
| `3D-P07` | `models/parts/part-insulator-suspension-string.glb` | 12× string gantung | Rangkaian piringan isolator kaca/keramik gantung + klem kabel ACSR | `SubEElectrical.tsx:394,416,452` |
| `3D-P08` | `models/parts/part-trash-rack-bar.glb` | 12–24× instansi | Satu batang profil teardrop saringan sampah + spacer bar | `SubAReservoirDam.tsx:166` (`trashBarsRef`) |
| `3D-P09` | `models/parts/part-penstock-flange-ring.glb` | 8–12× instansi | Cincin pengaku melingkar (stiffener ring) & flens baut untuk pipa penstock | `SubBConveyance.tsx:151` (`flangesRef`) |
| `3D-P10` | `models/parts/part-cooler-radiator-module.glb` | 5× generator + 2× GSU | Bank sirip penukar panas + rumah kipas aksial & bilah kipas ONAF terpisah (bisa berputar!) | `SubDGenerator.tsx:300` & `SubEElectrical.tsx:289` |
| `3D-P11` | `models/parts/part-miv-butterfly-disc.glb` | 1× animasi buka/tutup | Cakram katup kupu-kupu berbentuk lensa + poros trunnion + lengan counterweight hidrolik | `SubBConveyance.tsx:179` (`comp-main-inlet-valve`, respons terhadap mode `shutdown`) |
| `3D-P12` | `models/parts/part-spillway-tainter-gate.glb` | 3× bay animasi angkat | Pintu air radial Tainter pelat lengkung berangka rusuk belakang + 2 lengan radial | `SubAReservoirDam.tsx:466` (`comp-spillway`) |
| `3D-P13` | `models/parts/part-tilting-pad-bearing.glb` | 8–12× instansi melingkar | Satu segmen sepatu bantalan tilting-pad berlapis Babbitt + pegas/pivot sferis | `SubDGenerator.tsx:178` (`comp-bearings` saat Exploded / Section Cut) |
| `3D-P14` | `models/parts/part-turbine-head-cover.glb` | 1× penutup turbin | Pelat penutup atas turbin (head cover) berbaut + rumah seal poros (shaft gland seal) untuk mode Runner Exploded | `SubCTurbine.tsx` (`ASSET_GUIDELINES.md` §4.5 — `headCover +Y` saat Exploded) |

---

## KATEGORI 2: Model 3D Lingkungan, Arsitektur Powerhouse & Props Dekoratif (`isDecorative: true`)

| ID Aset | File Target | Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `3D-ENV01` | `models/environment/env-powerhouse-shell.glb` | `.glb`, `<= 8k tris`, cutaway terbuka sisi `+X/+Z` | Struktur beton gedung pembangkit (dinding belakang, dinding hulu penembus penstock, fondasi turbine pit & draft tube encasement, pintu layanan) | `Powerhouse.tsx:53` (`Powerhouse_Cutaway`) |
| `3D-ENV02` | `models/environment/env-powerhouse-floor-deck.glb` | `.glb`, lubang pit stator `R=4.6 m` | Lantai kerja generator floor (grating baja + pelat beton tepi + pagar pengaman kuning `#F5B942` + tangga baja menuju lantai turbin) | `Powerhouse.tsx:65–80` |
| `3D-ENV03` | `models/environment/env-powerhouse-steel-frame.glb` | `.glb`, struktur kisi | Kolom baja H-beam, rangka atap truss (roof trusses) berjarak `3.5 m`, dan balok lintasan rel crane (runway beams) | `Powerhouse.tsx:82–105` |
| `3D-ENV04` | `models/environment/env-overhead-bridge-crane.glb` | `.glb`, aksen `#F5B942`, troli/hook terpisah | Crane jembatan overhead 120 ton (double box girder kuning, kabin/walkway, troli hoist motor listrik, drum kabel, hook block ganda) | `Powerhouse.tsx:106–119` |
| `3D-ENV05` | `models/environment/env-museum-plinth.glb` | `.glb`, `230×160 m`, bevel tepi halus | Alas diorama museum arsitektural bertingkat dengan irisan lapisan geologi batuan dasar (cutaway bedrock strata) + referensi grid halus | `PlantScene.tsx:105` (`CutawayPlinth`) |
| `3D-ENV06` | `models/environment/env-valley-gorge-terrain.glb` | `.glb`, `<= 12k tris`, low-poly sculpted engineering style | Dinding tebing ngarai batu di belakang bendungan & perbukitan menurun ke hilir agar bendungan terlihat membentang di lembah sungai alami | `SubAReservoirDam.tsx:117,219` (`valleyGeo`) |
| `3D-ENV07` | `models/environment/env-yard-terrace-wall.glb` | `.glb` | Teras beton peninggian halaman gardu induk & koridor transmisi lengkap dengan dinding penahan tanah, selokan drainase, dan kerb pengaman kuning | `PlantScene.tsx:115–122` |
| `3D-ENV08` | `models/environment/env-switchyard-fence-gate.glb` | `.glb`, instanced posts + alpha wire mesh | Pagar kawat keamanan sekeliling switchyard + gerbang masuk ganda + kawat duri atas | `SubEElectrical.tsx:126–142` |
| `3D-ENV09` | `models/environment/env-dam-crest-furniture.glb` | `.glb` | Tiang lampu jalan puncak bendungan bergaya industri, kotak telemetri piezometer/pendulum, pagar pengaman parapet, dan rumah tangga inspeksi galeri | `SubAReservoirDam.tsx:302–316` |
| `3D-ENV10` | `models/environment/env-tailrace-riprap-banks.glb` | `.glb`, instanced rock clusters | Gugusan batu besar (riprap) penahan erosi di tepi saluran tailrace dan sungai hilir + stasiun ukur ketinggian air | `SubFDischarge.tsx:58–115` |
| `3D-ENV11` | `models/environment/env-stoplog-gantry-monorail.glb` | `.glb` | Hoist monorail + rak penyimpanan balok stoplog baja di atas portal `comp-draft-tube-outlet` | `SubFDischarge.tsx:28` (`comp-draft-tube-outlet` spec di `components.json`) |
| `3D-ENV12` | `models/environment/env-powerhouse-aux-panels.glb` | `.glb` | Props interior ruang mesin: panel kontrol lokal governor (HPU — Hydraulic Power Unit), tangki oli bertekanan, lemari proteksi turbin, dan meja operator mini | `Powerhouse.tsx` (dekoratif, ikut ghost saat Isolate aktif) |
| `3D-ENV13` | `models/environment/env-oil-lift-pump-skid.glb` | `.glb` | Skid pompa oli bertekanan tinggi untuk startup bantalan + pipa manifold pendingin menuju `comp-bearings` | `SubDGenerator.tsx:178` konteks `comp-bearings` |
| `3D-ENV14` | `models/environment/env-horizon-substation-silhouette.glb` | `.glb`, low-poly siluet | Siluet jauh gardu induk distribusi / kota beban ringan di ujung `comp-electrical-grid` sebagai konteks visual tujuan energi | `SubEElectrical.tsx:442` (`comp-electrical-grid`) |

---

## KATEGORI 3: PBR Texture Sets & Material Maps (22 Material Set ≈ 88 File Map)

> Setiap set terdiri dari minimal 3–5 peta terkompresi (`.ktx2` KTX2/Basis Universal atau `.png` 1024×1024 desktop / 512×512 mobile): `albedo` (sRGB), `normal` (OpenGL tangent-space), `roughness`, `metalness` (atau packed `ORM` — Occlusion/Roughness/Metalness dalam 1 file RGB untuk hemat memori GPU!).

| ID Aset | Folder & Prefix File Target | Peta yang Dibuat | Kalibrasi `DESIGN.md` | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `TEX-01` | `textures/pbr/concrete-dam-mass/` | `albedo`, `normal`, `orm` (2048 px) | `#6D7680`–`#8A939C`, r `0.88`, m `0.05` | `SubAReservoirDam.tsx` (`comp-dam`: tekstur beton monolit RCC, garis cor horizontal, sedikit noda air hujan) |
| `TEX-02` | `textures/pbr/concrete-reinforced-smooth/` | `albedo`, `normal`, `orm` (1024 px) | `#5B6773`–`#6D7680`, r `0.85`, m `0.05` | `Powerhouse.tsx`, `comp-water-intake`, `comp-headrace`, `comp-pressure-tunnel`, `comp-draft-tube`, `comp-draft-tube-outlet`, `comp-spillway` |
| `TEX-03` | `textures/pbr/concrete-wet-submerged/` | `albedo`, `normal`, `orm` (1024 px) | Gelap basah `#3E4A54`, r `0.35–0.65` | Zona bawah air `comp-dam`, `comp-water-intake`, `comp-spillway` chute, dinding `comp-tailrace` |
| `TEX-04` | `textures/pbr/bedrock-plinth-strata/` | `albedo`, `normal`, `orm` (2048 px) | `#1B242E`–`#26313B`, r `0.95`, m `0.0` | `PlantScene.tsx` (`CutawayPlinth`) & `SubAReservoirDam.tsx` (`valleyGeo` ngarai batu berlapis) |
| `TEX-05` | `textures/pbr/steel-penstock-coated/` | `albedo`, `normal`, `orm` (1024 px) | `#3D4E5E`, r `0.45`, m `0.78` | `SubBConveyance.tsx` (`comp-penstock`, `comp-main-inlet-valve`, `comp-intake-gate`): cat industri + garis las pelat melingkar |
| `TEX-06` | `textures/pbr/steel-cast-volute/` | `albedo`, `normal`, `orm` (1024 px) | `#4E5E6E`, r `0.42`, m `0.82` | `SubCTurbine.tsx` (`comp-spiral-casing`, throat `comp-draft-tube`, `comp-stay-vanes`): tekstur baja cor & segmen las |
| `TEX-07` | `textures/pbr/stainless-cnc-runner/` | `albedo`, `normal`, `orm`, `anisotropy` (1024 px) | `#B6C4D1` / `#C9A86A`, r `0.24`, m `0.92` | `SubCTurbine.tsx` (`comp-runner`, `comp-runner-blades`): jejak milling CNC halus mengikuti garis alir (streamwise) agar kurva sudu tajam |
| `TEX-08` | `textures/pbr/steel-forged-brushed/` | `albedo`, `normal`, `orm` (1024 px) | `#8C9BA8`–`#9AA8B5`, r `0.26–0.32`, m `0.90` | `comp-main-shaft`, `comp-guide-vanes`, `comp-bearings` collar, `comp-rotor` hub & spider |
| `TEX-09` | `textures/pbr/silicon-steel-lamination/` | `albedo`, `normal`, `orm` (1024 px) | `#3E4B58`–`#46535F`, r `0.55`, m `0.72` | `SubDGenerator.tsx` (`comp-stator` 6 paket inti, `comp-rotor` rim laminasi) & inti 3-kaki `comp-step-up-transformer` |
| `TEX-10` | `textures/pbr/copper-winding-coil/` | `albedo`, `normal`, `orm` (1024 px) | `#B86B35` / `#C4773B`, r `0.32`, m `0.85` | `SubDGenerator.tsx` (`comp-field-winding`, `comp-stator-winding`), slip rings `comp-excitation-system`, kumparan `comp-step-up-transformer` |
| `TEX-11` | `textures/pbr/copper-vpi-taped-endturn/` | `albedo`, `normal`, `orm` (1024 px) | `#9E6338`, r `0.48`, m `0.35` | Lapisan pita isolasi mica-epoxy VPI & tali pengikat kepala lilitan `comp-stator-winding` |
| `TEX-12` | `textures/pbr/steel-galvanized-lattice/` | `albedo`, `normal`, `orm` (1024 px) | `#7D8A97`, r `0.48`, m `0.72` | `structural.tsx` (`SegmentLattice` untuk `comp-switchyard`, `comp-transmission-line`, `comp-electrical-grid`) & `comp-trash-rack` |
| `TEX-13` | `textures/pbr/porcelain-insulator-glazed/` | `albedo`, `normal`, `orm` (512 px) | `#C9D3DC` / `#8E9AA6`, r `0.22`, m `0.05` | `structural.tsx` (`Insulator` di terminal, GSU HV/LV bushings, arrester, breaker, tower strings) |
| `TEX-14` | `textures/pbr/enamel-industrial-slate/` | `albedo`, `normal`, `orm` (1024 px) | `#2B3540`–`#4A5866`, r `0.55`, m `0.50` | `comp-generator-housing`, tangki `comp-step-up-transformer`, kubikel `comp-excitation-system`, `comp-circuit-breaker`, kiosk switchyard |
| `TEX-15` | `textures/pbr/metal-grating-floor/` | `albedo`, `normal`, `orm`, `alpha` (1024 px) | `#4B5866`, r `0.65`, m `0.45` | `Powerhouse.tsx:66` (lantai grating generator floor — tembus pandang realistis ke pit turbin di bawahnya!) |
| `TEX-16` | `textures/pbr/gravel-switchyard-mat/` | `albedo`, `normal`, `orm` (1024 px) | `#34404C`, r `0.98`, m `0.0` | `SubEElectrical.tsx:344` (hamparan batu pecah pengaman tegangan langkah di `comp-switchyard`) |
| `TEX-17` | `textures/pbr/riverbed-cobble-riprap/` | `albedo`, `normal`, `orm` (1024 px) | `#1F2A35`–`#333E4A`, r `0.92`, m `0.0` | `SubFDischarge.tsx:62,92` (dasar & tebing batu `comp-tailrace` dan `comp-downstream-channel`) |
| `TEX-18` | `textures/pbr/asphalt-dam-crest-road/` | `albedo`, `normal`, `orm` (1024 px) | `#4A535C`, r `0.85`, m `0.0` | `SubAReservoirDam.tsx:282` (dek jalan raya puncak bendungan + marka bahu jalan tipis) |
| `TEX-19` | `textures/pbr/aluminum-brushed-busduct/` | `albedo`, `normal`, `orm` (1024 px) | `#A4B0BB`, r `0.30`, m `0.85` | `SubEElectrical.tsx:194` (`comp-busbar` IPB, bus tubular switchyard) |
| `TEX-20` | `textures/pbr/acsr-stranded-cable/` | `albedo`, `normal`, `orm` (512 px) | `#9AA6B2`, r `0.35`, m `0.80` | `SubEElectrical.tsx:427,464` (tekstur pilinan kawat aluminium kabel katenari transmisi) |
| `TEX-21` | `textures/pbr/safety-hazard-stripe/` | `albedo`, `roughness` (512 px) | `#F5B942` + `#1B242E` | Garis peringatan tepi crane girder (`Powerhouse.tsx`), tepi teras switchyard (`PlantScene.tsx:119`), dan zona bahaya pit |
| `TEX-22` | `textures/pbr/wear-cavitation-pitting-mask/` | `roughness_delta`, `normal_detail`, `mask` (1024 px) | Pitting korosi/kavitasi halus | Overlay opsional pada `comp-runner-blades` & `comp-draft-tube` saat **Scenario D: Efficiency Degradation** aktif di Simulator! |

---

## KATEGORI 4: Environment Maps (HDRI / IBL) & Pencahayaan Studio

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `ENV-01` | `env/denryu-dark-studio-lab.hdr` | Radiance `.hdr` (atau `.exr` 1024×512), 16-bit float, PMREM-ready | Environment map studio sains gelap (`#0B1016`) dengan softbox overhead hangat `#FFF5E6` dan strip rim-light cyan `#36C5D9` untuk refleksi logam realistis tanpa merusak kontras latar gelap | `StudioLighting.tsx` (`<Environment files={...} environmentIntensity={0.75} />`) — seluruh halaman 3D |
| `ENV-02` | `env/denryu-blade-inspection-studio.hdr` | `.hdr` 1024×512, kontras spekular tinggi (zebra-like soft light strips) | HDRI khusus inspeksi permukaan logam lengkung agar kelengkungan ganda 3D sudu Francis terbaca sangat jelas | `StudioLighting.tsx` saat `runnerMode === 'blade_inspection'` di `PlantAnatomyPage.tsx` |
| `ENV-03` | `env/denryu-turbine-hall-interior.hdr` | `.hdr` 1024×512 | Refleksi ruang turbin & generator hall industrial (lampu high-bay lembut, dinding beton) | `StudioLighting.tsx` untuk preset kamera interior (`cam-preset-turbine-cutaway`, `cam-preset-generator-hall`, `cam-preset-shaft-coupling`) |
| `ENV-04` | `env/denryu-twilight-gorge-exterior.hdr` | `.hdr` 1024×512 | Langit senja biru tua pegunungan (opsional jika ingin tema cahaya luar lebih atmosferik di Overview) | `StudioLighting.tsx` (mode opsional `OverviewPage.tsx` / `cam-preset-dam-overview`) |
| `ENV-05` | `env/plinth-contact-ao-shadow.png` | `.png` 1024×1024 grayscale | Peta Contact Ambient Occlusion halus di bawah bendungan, powerhouse, dan transformator pada plinth | `PlantScene.tsx` (`CutawayPlinth`) untuk membumikan struktur berat ke alas museum |

---

## KATEGORI 5: Tekstur VFX, Partikel, LUT & Custom GLSL Shaders

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `VFX-01` | `textures/vfx/water-reservoir-normal.png` | Tileable Normal Map `1024×1024` | Peta normal riak permukaan air waduk tenang untuk di-scroll 2 layer berlawanan arah | `SubAReservoirDam.tsx:238` (permukaan bebas `comp-reservoir`, Stage 01) |
| `VFX-02` | `textures/vfx/water-tailrace-flowmap.png` | Flow Map RG + Foam Mask `1024×1024` | Peta arah aliran & buih halus keluar dari twin `comp-draft-tube-outlet` melambat ke `comp-tailrace` & sungai | `SubFDischarge.tsx:73,102` (permukaan air `comp-tailrace` & `comp-downstream-channel`, Stage 09) |
| `VFX-03` | `textures/vfx/water-spillway-whitewater.png` | Tileable Alpha+Albedo `512×1024` | Tekstur aliran air berbusa/aerasi menuruni saluran ogee & loncatan hidrolik di stilling basin | `SubAReservoirDam.tsx:429` (`comp-spillway`, opsional saat demo banjir) |
| `VFX-04` | `textures/vfx/streamline-chevron-ribbon.png` | Alpha + Emissive strip `512×128` | Tekstur pita aliran hidrodinamik (gradasi transparan + chevron arah lembut `#2589D8` → `#36C5D9`) menggantikan kerucut kaku | `FlowVisualizers.tsx:146` (lintasan `waterCurve` & mode `water_flow_runner`, juga versi statis saat `reducedMotion`) |
| `VFX-05` | `textures/vfx/swirl-droplet-sprite.png` | Soft radial alpha sprite `256×256` | Sprite partikel pusaran lembut untuk aliran spiral casing → wicket gates → runner blades | `FlowVisualizers.tsx:157` (`swirlParticlesRef`, Stage 04 & `runnerMode === 'water_flow'`) |
| `VFX-06` | `textures/vfx/pressure-gradient-lut.png` | `256×16` 1D LUT strip | Peta warna tekanan hidrostatik (biru muda tekanan rendah di intake → biru tua/cyan tekanan tinggi di dasar penstock) | `SubBConveyance.tsx` & `FlowVisualizers.tsx` pada `Stage 03 Water Conveyance` (`ENERGY_JOURNEY_SPEC.md` §3 Stage 03) |
| `VFX-07` | `textures/vfx/cavitation-vortex-rope-noise.png` | Seamless Perlin/Voronoi noise `512×512` | Tekstur pusaran tali uap heliks (part-load vortex rope) + sprite gelembung mikro kavitasi di bawah nose cone dalam draft tube | `SubCTurbine.tsx` / `FlowVisualizers.tsx` saat Simulator memicu warning `DEEP_PART_LOAD_CAVITATION_RISK` |
| `VFX-08` | `textures/vfx/torque-vector-arrow-strip.png` | Tileable alpha strip `512×128` | Panah vektor torsi mekanis emas-cyan (`#F5B942`/`#36C5D9`) melingkar & memanjat heliks di sepanjang poros utama | `FlowVisualizers.tsx:177` (`torqueRingRef`, Stage 04 & Stage 05 Mechanical Transmission) |
| `VFX-09` | `textures/vfx/magnetic-flux-arc-sprite.png` | Alpha gradient strip `512×256` | Garis medan fluks magnetik radial lembut melintasi celah udara (air-gap) antara 24 kutub rotor & lilitan stator | `FlowVisualizers.tsx:191` (`fluxGroupRef`, Stage 06 Electrical Generation) |
| `VFX-10` | `textures/vfx/electrical-ac-pulse-sprite.png` | Soft glow + wave packet `256×256` | Pulsa paket energi listrik AC kuning-cyan (`#F5B942`) yang meluncur di busbar, transformer, switchyard, dan kabel katenari | `FlowVisualizers.tsx:167` (`elecParticlesRef`, Stage 07 & Stage 08) |
| `VFX-11` | `textures/vfx/thermal-cooling-arrow.png` | Dual-color flow sprite `256×128` | Panah sirkulasi pendinginan (oranye panas `#E07B39` keluar stator → biru dingin `#3FA6E6` masuk dari cooler) | `SubDGenerator.tsx:297` (`comp-cooling-system`, Stage 06) |
| `VFX-12` | `textures/vfx/section-cut-plane-frame.png` | Alpha blueprint grid + corner brackets `1024×1024` | Bingkai bidang potong X/Y/Z bergaya CAD dengan grid milimeter tipis & sudut siku cyan | `PlantScene.tsx:244` (visual plane ketika `sectionCut.enabled === true`) |
| `VFX-13` | `textures/vfx/section-cap-hatch.png` | Tileable 45° engineering cross-hatch `512×512` | Pola arsir penampang teknik (ISO hatch) untuk bidang potong padat saat Section Cut | Stencil cap / cutaway material di `PlantScene.tsx` & `SubA`–`SubF` |
| `VFX-14` | `shaders/denryu-water-surface.glsl` | Vertex + Fragment GLSL | Shader permukaan air ringan (dual scrolling normal + Fresnel refleksi + kedalaman tepi + dukungan `clippingPlanes` & `reducedMotion`) | `SubAReservoirDam.tsx` (`comp-reservoir`) & `SubFDischarge.tsx` (`comp-tailrace`, `comp-downstream-channel`) |
| `VFX-15` | `shaders/denryu-energy-streamline.glsl` | Vertex + Fragment GLSL | Shader pita alir beranimasi berbasis waktu UV dengan modulasi kecepatan dari `flowRateM3s` / `electricalPowerW` | `FlowVisualizers.tsx` (aliran air, torsi heliks, & arus listrik) |
| `VFX-16` | `shaders/denryu-selection-fresnel.glsl` | Fragment GLSL snippet / Material patch | Efek Fresnel rim-highlight `#36C5D9` (Selected/Hover) dan ghost wireframe `opacity 0.08` (Isolate) yang rapi tanpa neon berlebihan | `ComponentGroup.tsx:115` (`DESIGN.md` §4.1 Selection, Highlight & State Shading) |

---

## KATEGORI 6: 3D Industrial Decals, Nameplates, Panel Instrumen & Signage

| ID Aset | File Target | Format & Resolusi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `DEC-01` | `textures/decals/decal-gsu-rating-plate.png` | `.png` `1024×640` | Pelat spesifikasi logam GSU Transformer (`DENRYU GSU-01 · 55 MVA · 11 kV Δ / 132 kV YNd11 · 50 Hz · ONAN/ONAF · 3-PHASE · SYNTHETIC MODEL`) | `SubEElectrical.tsx:332` (sudah ada mesh rating plate kosong `[0.7, 0.45, 0.02]`!) |
| `DEC-02` | `textures/decals/decal-generator-nameplate.png` | `.png` `1024×640` | Pelat nama generator sinkron (`UNIT 01 · VERTICAL SALIENT POLE · 50 MW · 24 POLES · 250 RPM · 50 HZ · CLASS F`) | `SubDGenerator.tsx:381` (dinding barel `comp-generator-housing`) |
| `DEC-03` | `textures/decals/decal-turbine-data-plate.png` | `.png` `1024×640` | Pelat nama Turbin Francis (`FRANCIS REACTION · H=85m · Q=60m³/s · 15 BLADES · 20 WICKET GATES`) | `SubCTurbine.tsx:294` (bagian luar `comp-spiral-casing` / turbine pit) |
| `DEC-04` | `textures/decals/decal-avr-cubicle-front.png` | `.png` `1024×1024` (3 panel: AVR, Thyristor, DC Breaker) | Tekstur tampak depan 3 lemari kubikel eksitasi: layar digital AVR, voltmeter/ammeter, mimic diagram LED, kisi louver pendingin, handle pintu | `SubDGenerator.tsx:354–375` (3 kubikel di lantai generator `comp-excitation-system`) |
| `DEC-05` | `textures/decals/decal-switchyard-relay-kiosk.png` | `.png` `512×512` | Muka panel kiosk relai proteksi switchyard (indikator status breaker 132 kV, synchroscope mini, warning label) | `SubEElectrical.tsx:398–405` (relay kiosk di `comp-switchyard`) |
| `DEC-06` | `textures/decals/decal-terminal-phase-sign.png` | `.png` `512×256` | Stiker fasa & tegangan kotak terminal generator (`L1 / L2 / L3 · 11 kV · HIGH CURRENT BUS`) | `SubEElectrical.tsx:179` (sudah ada plat kuning kosong `[0.02, 0.5, 0.9]`!) |
| `DEC-07` | `textures/decals/decal-hv-danger-132kv.png` | `.png` transparan `512×512` | Rambu keselamatan listrik standar ISO 7010 (`DANGER · 132 kV HIGH VOLTAGE`) | Pagar `comp-switchyard`, kaki pylon `comp-transmission-line`, dan dinding bay `comp-step-up-transformer` |
| `DEC-08` | `textures/decals/decal-datum-elevation-gauge.png` | `.png` transparan `256×2048` | Mistar pengukur elevasi air vertikal (`EL +86 m FSL`, `EL +62 m INTAKE`, `EL 0 m RUNNER`, `EL -5.5 m TWL`) | Dinding hulu `comp-dam` (Stage 01 elevation gauge marker) & dinding `comp-tailrace` |
| `DEC-09` | `textures/decals/decal-bearing-oil-sightglass.png` | `.png` `256×256` | Kaca duga level minyak pelumas (MIN / NORMAL / MAX + indikator suhu RTD) | `SubDGenerator.tsx:190` (sudah ada mesh jendela oli `[0.06, 0.3, 0.4]`!) |
| `DEC-10` | `textures/decals/decal-crane-swl-stencil.png` | `.png` transparan `2048×256` | Stensil badan crane overhead (`DENRYU POWERHOUSE · SWL 120 TON · UNIT 01`) | `Powerhouse.tsx:108` (sisi girder kuning overhead bridge crane) |
| `DEC-11` | `textures/decals/decal-penstock-flow-stencil.png` | `.png` transparan `1024×256` | Stensil panah arah aliran & kelas tekanan pipa pesat (`WATER FLOW → · UNIT 01 PENSTOCK · 85m HEAD`) | `SubBConveyance.tsx:141` (`comp-penstock`) |
| `DEC-12` | `textures/decals/decal-cooling-pipe-markers.png` | `.png` `512×256` | Label kode warna pipa air pendingin (`COLD SUPPLY →` `#3FA6E6` & `← WARM RETURN` `#E07B39`) | `SubDGenerator.tsx:310` (`comp-cooling-system`) |
| `DEC-13` | `textures/decals/decal-powerhouse-safety-signs.png` | `.png` sprite sheet `1024×1024` | Kumpulan rambu ISO keselamatan dinding powerhouse (pelindung telinga, helm, ruang terbatas turbine pit, jalur evakuasi, nomor unit `01`) | Dinding beton `Powerhouse.tsx:56–64` |

---

## KATEGORI 7: Aset Visual 2D — Skematik Interaktif, 36 Thumbnail, 36 Blueprint & Cover

### 7A. Upgrade Skematik Vektor Interaktif 2D (3 Aset Utama)

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-S01` | `images/schematics/plant-cross-section-2d-master.svg` | Vector `.svg` (`viewBox="0 0 1000 410"`), 36 `<g id="comp-*">` presisi, gaya CAD gelap | Skematik potongan melintang PLTA akurasi teknik tinggi menggantikan `<rect>` kotak sederhana: profil lengkung bendungan ogee, bellmouth intake, surge tank, penstock, volute+runner, poros+generator 24 kutub, GSU, switchyard, pylon katenari, draft tube elbow & tailrace + datum HGL | `apps/web/src/components/PlantSchematic2DFallback.tsx` (`AC-17` fallback saat WebGL2 mati/error) |
| `2D-S02` | `images/schematics/electrical-single-line-diagram.svg` | Vector `.svg` (standar simbol IEC 60617) | Single-Line Diagram (SLD) sistem kelistrikan Unit 01: Synchronous Gen (`G~ 11 kV 50 Hz`) → CT/Terminals → IPB Busbar → GCB → GSU (`Δ/Y 11/132 kV`) → Surge Arrester → HV Breaker → Disconnector → ACSR Line → Grid | `TechnicalLibraryPage.tsx`, `ComponentInspector.tsx` (Subsistem E), & `EnergyJourneyPage.tsx` Stage 06–08 |
| `2D-S03` | `images/schematics/hydraulic-grade-line-profile.svg` | Vector `.svg` (`1200×480`) | Profil Hidrolik lengkap dengan garis Energy Grade Line (EGL) & Hydraulic Grade Line (HGL): $Z_{\text{hw}}$, head loss trash rack/intake/tunnel/penstock ($\Delta H_{\text{loss}}$), surge tank level, Net Head $H$, draft tube suction head, dan $Z_{\text{tw}}$ | `TechnicalLibraryPage.tsx` & `EnergyJourneyPage.tsx` Stage 01–04 & Stage 09 |

### 7B. 36 Render Thumbnail Komponen (`comp-*.webp`)

> 36 gambar pratinjau studio isometrik (rasio `16:10`, `640×400 px`, `.webp` latar `#0B1016` dengan rim highlight `#36C5D9`) — **1 aset per komponen kanonik**.
> **Lokasi Pemasangan Bersama:** Header kartu `ComponentInspector.tsx`, hover preview di `HierarchyTree.tsx`, dan kartu tautan komponen di `EnergyJourneyPage.tsx` / `TechnicalLibraryPage.tsx`.

| ID Aset | File Target | Komponen (`componentId`) | Fokus Visual Thumbnail |
|---|---|---|---|
| `2D-T01` | `images/components/comp-reservoir.webp` | `comp-reservoir` | Irisan cekungan waduk biru dengan garis elevasi Headwater |
| `2D-T02` | `images/components/comp-dam.webp` | `comp-dam` | Profil potongan bendungan gravitasi beton bertangga + galeri |
| `2D-T03` | `images/components/comp-water-intake.webp` | `comp-water-intake` | Bellmouth intake beton terendam dengan garis arus konvergen |
| `2D-T04` | `images/components/comp-trash-rack.webp` | `comp-trash-rack` | Kisi batang baja vertikal saringan sampah di mulut intake |
| `2D-T05` | `images/components/comp-intake-gate.webp` | `comp-intake-gate` | Daun pintu darurat baja + batang angkat & rumah hoist puncak |
| `2D-T06` | `images/components/comp-spillway.webp` | `comp-spillway` | Pelimpah ogee 3 pintu Tainter + chute & kolam olak baffle |
| `2D-T07` | `images/components/comp-headrace.webp` | `comp-headrace` | Potongan saluran hantar beton bertekanan rendah |
| `2D-T08` | `images/components/comp-pressure-tunnel.webp` | `comp-pressure-tunnel` | Terowongan tekan berlapis beton di dalam irisan batuan |
| `2D-T09` | `images/components/comp-surge-tank.webp` | `comp-surge-tank` | Tangki pendatar silinder cutaway menampilkan kolom air osilasi |
| `2D-T10` | `images/components/comp-penstock.webp` | `comp-penstock` | Pipa pesat baja miring + cincin stiffener + blok angkur beton |
| `2D-T11` | `images/components/comp-main-inlet-valve.webp` | `comp-main-inlet-valve` | Katup kupu-kupu MIV potongan menampilkan cakram lensa & servomotor |
| `2D-T12` | `images/components/comp-spiral-casing.webp` | `comp-spiral-casing` | Rumah keong 360° meruncing semi-transparan menampakkan stay ring |
| `2D-T13` | `images/components/comp-stay-vanes.webp` | `comp-stay-vanes` | Cincin stay ring dengan 16 pilar hydrofoil struktural tetap |
| `2D-T14` | `images/components/comp-guide-vanes.webp` | `comp-guide-vanes` | Kaskade 20 wicket gate berputar + cincin pengatur cyan |
| `2D-T15` | `images/components/comp-runner.webp` | `comp-runner` | Close-up Francis Runner lengkap (crown, 15 sudu, shroud band, nose cone) |
| `2D-T16` | `images/components/comp-runner-blades.webp` | `comp-runner-blades` | Makro 1 hero blade lengkung ganda + anotasi Leading/Trailing Edge |
| `2D-T17` | `images/components/comp-main-shaft.webp` | `comp-main-shaft` | Poros vertikal baja tempa + flens kopling berbaut |
| `2D-T18` | `images/components/comp-draft-tube.webp` | `comp-draft-tube` | Kerucut baja throat & siku beton 90° melebar di bawah runner |
| `2D-T19` | `images/components/comp-rotor.webp` | `comp-rotor` | Rotor sinkron 24 kutub (hub, spider, rim laminasi, sepatu kutub) |
| `2D-T20` | `images/components/comp-stator.webp` | `comp-stator` | Inti stator baja silikon 6 paket berlaminasi & rangka berusuk cutaway |
| `2D-T21` | `images/components/comp-field-winding.webp` | `comp-field-winding` | Close-up lilitan tembaga datar pada kutub menonjol rotor |
| `2D-T22` | `images/components/comp-stator-winding.webp` | `comp-stator-winding` | Batang Roebel tembaga di slot stator + anyaman end-turn basket |
| `2D-T23` | `images/components/comp-excitation-system.webp` | `comp-excitation-system` | Cincin selip + sikat karbon poros & 3 kubikel AVR thyristor |
| `2D-T24` | `images/components/comp-bearings.webp` | `comp-bearings` | Braket spider 6 lengan + bak oli & tilting-pad thrust bearing |
| `2D-T25` | `images/components/comp-cooling-system.webp` | `comp-cooling-system` | Bank radiator pendingin udara-air stator dengan manifold biru/oranye |
| `2D-T26` | `images/components/comp-generator-housing.webp` | `comp-generator-housing` | Barel penutup silinder generator cutaway + pita keselamatan cyan |
| `2D-T27` | `images/components/comp-generator-terminal.webp` | `comp-generator-terminal` | Kotak terminal 3 fasa + bushing porselen + ring CT |
| `2D-T28` | `images/components/comp-busbar.webp` | `comp-busbar` | 3 saluran busbar fasa terisolasi (IPB) di atas penyangga |
| `2D-T29` | `images/components/comp-circuit-breaker.webp` | `comp-circuit-breaker` | Generator Circuit Breaker (GCB) 3 kutub SF6 horizontal |
| `2D-T30` | `images/components/comp-step-up-transformer.webp` | `comp-step-up-transformer` | GSU Transformer cutaway menampilkan inti 3-kaki, radiator & bushing HV |
| `2D-T31` | `images/components/comp-switchyard.webp` | `comp-switchyard` | Halaman gardu induk AIS (gantry, arrester, breaker, disconnector, CT) |
| `2D-T32` | `images/components/comp-transmission-line.webp` | `comp-transmission-line` | Menara kisi baja suspensi + isolator gantung + 3 katenari ACSR |
| `2D-T33` | `images/components/comp-electrical-grid.webp` | `comp-electrical-grid` | Menara dead-end interkoneksi jaringan dengan suar hijau sinkron |
| `2D-T34` | `images/components/comp-draft-tube-outlet.webp` | `comp-draft-tube-outlet` | Portal keluar beton kembar + pilar pemisah & alur stoplog |
| `2D-T35` | `images/components/comp-tailrace.webp` | `comp-tailrace` | Saluran tailrace beton terbuka dengan aliran tenang |
| `2D-T36` | `images/components/comp-downstream-channel.webp` | `comp-downstream-channel` | Sungai hilir alami dengan perkuatan riprap tebing |

### 7C. 36 Diagram Potongan / Engineering Blueprint 2D per Komponen (`blueprint-comp-*.svg`)

> 36 diagram vektor garis teknis bergaya CAD gelap (latar `#0B1016`, garis konstruksi `#9FB1C2`, anotasi dimensi/aliran `#36C5D9` / `#2589D8` / `#F5B942`) untuk **Tab `Principle` & Tab `Construction`** di `ComponentInspector.tsx`!

| ID Aset | File Target | Isi Diagram Teknis Spesifik | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|
| `2D-BP01` | `images/blueprints/blueprint-comp-reservoir.svg` | Penampang cekungan waduk: FSL, MOL, active storage vs dead storage, $H_{\text{gross}} = Z_{\text{hw}} - Z_{\text{tw}}$ | `ComponentInspector.tsx` (`comp-reservoir`, tab Principle/Construction) |
| `2D-BP02` | `images/blueprints/blueprint-comp-dam.svg` | Diagram gaya bendungan gravitasi: tekanan hidrostatik segitiga, tekanan uplift dasar, berat sendiri $W$, galeri drainase & grout curtain | `ComponentInspector.tsx` (`comp-dam`) |
| `2D-BP03` | `images/blueprints/blueprint-comp-water-intake.svg` | Potongan bellmouth intake terendam: rasio submergence anti-vortex, kurva kontraksi aliran, slot stoplog & air vent | `ComponentInspector.tsx` (`comp-water-intake`) |
| `2D-BP04` | `images/blueprints/blueprint-comp-trash-rack.svg` | Penampang profil batang teardrop vs datar + rumus kehilangan tekanan screen drag & mekanisme rake | `ComponentInspector.tsx` (`comp-trash-rack`) |
| `2D-BP05` | `images/blueprints/blueprint-comp-intake-gate.svg` | Skema pintu geser/roda darurat: skin plate, box girder, J-seal elastomer, katup bypass penyama tekanan, silinder hoist | `ComponentInspector.tsx` (`comp-intake-gate`) |
| `2D-BP06` | `images/blueprints/blueprint-comp-spillway.svg` | Profil kurva Ogee Creager, pintu Tainter radial, flip bucket / loncatan hidrolik (hydraulic jump) di baffle blocks | `ComponentInspector.tsx` (`comp-spillway`) |
| `2D-BP07` | `images/blueprints/blueprint-comp-headrace.svg` | Potongan melintang saluran hantar beton (lining tebal, aliran bertekanan rendah, profil kecepatan) | `ComponentInspector.tsx` (`comp-headrace`) |
| `2D-BP08` | `images/blueprints/blueprint-comp-pressure-tunnel.svg` | Penampang terowongan batu berlapis beton + contact grouting + zona rock cover | `ComponentInspector.tsx` (`comp-pressure-tunnel`) |
| `2D-BP09` | `images/blueprints/blueprint-comp-surge-tank.svg` | Skema osilasi massa air saat penutupan cepat wicket gate (upsurge & downsurge envelope) | `ComponentInspector.tsx` (`comp-surge-tank`) |
| `2D-BP10` | `images/blueprints/blueprint-comp-penstock.svg` | Potongan pipa pesat: hoop stress $\sigma_\theta = pD/2t$, cincin stiffener, expansion joint, dan anchor block di belokan | `ComponentInspector.tsx` (`comp-penstock`) |
| `2D-BP11` | `images/blueprints/blueprint-comp-main-inlet-valve.svg` | Potongan katup kupu-kupu posisi Buka (0°) vs Tutup (90°), seal perawatan, pipa bypass, dan counterweight darurat | `ComponentInspector.tsx` (`comp-main-inlet-valve`) |
| `2D-BP12` | `images/blueprints/blueprint-comp-spiral-casing.svg` | Tampak atas 360° penyempitan luas penampang volute ($A(\theta) \propto \theta$) untuk menjaga kecepatan tangensial seragam | `ComponentInspector.tsx` (`comp-spiral-casing`) |
| `2D-BP13` | `images/blueprints/blueprint-comp-stay-vanes.svg` | Penampang stay ring atas-bawah menahan beban aksial generator & mengarahkan aliran radial ke wicket gates | `ComponentInspector.tsx` (`comp-stay-vanes`) |
| `2D-BP14` | `images/blueprints/blueprint-comp-guide-vanes.svg` | Mekanisme kinematika regulating ring, link, shear pin pengaman, dan perubahan sudut bukaan 0% → 50% → 85% → 100% | `ComponentInspector.tsx` (`comp-guide-vanes`) |
| `2D-BP15` | `images/blueprints/blueprint-comp-runner.svg` | Potongan meridian Turbin Francis (crown, band, labyrinth seals, aliran radial masuk → aksial keluar, keseimbangan gaya aksial) | `ComponentInspector.tsx` (`comp-runner`) |
| `2D-BP16` | `images/blueprints/blueprint-comp-runner-blades.svg` | Segitiga kecepatan Euler ($u_1, c_1, w_1$ di Leading Edge dan $u_2, c_2, w_2$ di Trailing Edge) & profil tekanan sisi pressure vs suction | `ComponentInspector.tsx` (`comp-runner-blades`) |
| `2D-BP17` | `images/blueprints/blueprint-comp-main-shaft.svg` | Diagram tegangan puntir & beban aksial poros, sambungan flens baut tegang, shaft gland seal, dan posisi bantalan | `ComponentInspector.tsx` (`comp-main-shaft`) |
| `2D-BP18` | `images/blueprints/blueprint-comp-draft-tube.svg` | Penampang difuser siku 90°: konversi kecepatan $v_2 \to v_3$ menjadi pemulihan tekanan hisap vakum di bawah runner | `ComponentInspector.tsx` (`comp-draft-tube`) |
| `2D-BP19` | `images/blueprints/blueprint-comp-rotor.svg` | Tampak atas kuadran rotor 24 kutub (polaritas N–S bergantian, batang damper di sepatu kutub, jalur fluks magnet) | `ComponentInspector.tsx` (`comp-rotor`) |
| `2D-BP20` | `images/blueprints/blueprint-comp-stator.svg` | Detail laminasi inti baja silikon 0.35 mm (menekan arus eddy), saluran ventilasi radial antar paket, dan geometri gigi slot | `ComponentInspector.tsx` (`comp-stator`) |
| `2D-BP21` | `images/blueprints/blueprint-comp-field-winding.svg` | Potongan melintang 1 kutub: kumparan tembaga edge-wound, isolasi Class F/H, pole collar, dan penahan gaya sentrifugal | `ComponentInspector.tsx` (`comp-field-winding`) |
| `2D-BP22` | `images/blueprints/blueprint-comp-stator-winding.svg` | Detail penampang 1 slot stator: batang Roebel tertransposisi, groundwall VPI mica-epoxy, slot armor semi-konduktif, dan wedge | `ComponentInspector.tsx` (`comp-stator-winding`) |
| `2D-BP23` | `images/blueprints/blueprint-comp-excitation-system.svg` | Diagram skematik Static Thyristor Excitation: Excitation Transformer → 3-Phase Thyristor Bridge → AVR/PSS → Field Breaker → Slip Rings | `ComponentInspector.tsx` (`comp-excitation-system`) |
| `2D-BP24` | `images/blueprints/blueprint-comp-bearings.svg` | Prinsip film oli hidrodinamik (Reynolds wedge) pada sepatu tilting-pad Babbitt + sistem pompa oil-lift saat startup & RTD sensor | `ComponentInspector.tsx` (`comp-bearings`) |
| `2D-BP25` | `images/blueprints/blueprint-comp-cooling-system.svg` | Siklus sirkulasi tertutup udara panas stator → 6 radiator air-to-water → udara dingin kembali ke kipas rotor | `ComponentInspector.tsx` (`comp-cooling-system`) |
| `2D-BP26` | `images/blueprints/blueprint-comp-generator-housing.svg` | Penampang barel penutup generator: insulasi akustik, pintu akses ber-interlock, port pemadam CO₂, dan jalur aliran udara tertutup | `ComponentInspector.tsx` (`comp-generator-housing`) |
| `2D-BP27` | `images/blueprints/blueprint-comp-generator-terminal.svg` | Diagram sambungan star-point netral (NGR/NGT), 3 fasa keluar (`U/V/W`), ring CT proteksi diferensial (87G) & metering | `ComponentInspector.tsx` (`comp-generator-terminal`) |
| `2D-BP28` | `images/blueprints/blueprint-comp-busbar.svg` | Penampang Isolated Phase Bus (IPB): konduktor tubular tengah, isolator penyangga, selubung aluminium terpentanahan (anti-short antar fasa) | `ComponentInspector.tsx` (`comp-busbar`) |
| `2D-BP29` | `images/blueprints/blueprint-comp-circuit-breaker.svg` | Skema pemutus GCB 3 kutub: kontak utama & kontak busur (arcing contacts), ruang pemadam gas SF6/vakum, dan pemeriksaan sinkronisasi (25) | `ComponentInspector.tsx` (`comp-circuit-breaker`) |
| `2D-BP30` | `images/blueprints/blueprint-comp-step-up-transformer.svg` | Potongan GSU: inti 3 kaki, hubungan vektor `YNd11` (11 kV Δ → 132 kV Y), sirkulasi oli ONAN/ONAF, konservator & relai Buchholz | `ComponentInspector.tsx` (`comp-step-up-transformer`) |
| `2D-BP31` | `images/blueprints/blueprint-comp-switchyard.svg` | Tata letak bay AIS 132 kV: urutan surge arrester → SF6 breaker → disconnector → CT/CVT → gantry + grid pentanahan bawah kerikil | `ComponentInspector.tsx` (`comp-switchyard`) |
| `2D-BP32` | `images/blueprints/blueprint-comp-transmission-line.svg` | Penampang kabel ACSR (inti baja + untaian aluminium), kawat petir OPGW sudut lindung, jarak bebas fasa, dan profil katenari | `ComponentInspector.tsx` (`comp-transmission-line`) |
| `2D-BP33` | `images/blueprints/blueprint-comp-electrical-grid.svg` | Diagram jaringan sinkron multi-pembangkit, frekuensi 50 Hz bersama, keseimbangan beban vs pembangkitan (reserve & deficit) | `ComponentInspector.tsx` (`comp-electrical-grid`) |
| `2D-BP34` | `images/blueprints/blueprint-comp-draft-tube-outlet.svg` | Tampak depan & samping portal kembar terendam: submergence minimum anti-udara, pilar pemisah, dan prosedur pemasangan stoplog | `ComponentInspector.tsx` (`comp-draft-tube-outlet`) |
| `2D-BP35` | `images/blueprints/blueprint-comp-tailrace.svg` | Penampang melintang saluran terbuka tailrace: kecepatan subkritis, dinding pengarah, perkuatan riprap, dan sensor elevasi tailwater | `ComponentInspector.tsx` (`comp-tailrace`) |
| `2D-BP36` | `images/blueprints/blueprint-comp-downstream-channel.svg` | Diagram konservasi massa air ($\dot{m}_{\text{in}} = \dot{m}_{\text{out}}$) dan pengembalian aliran ramah ekologi ke sungai hilir | `ComponentInspector.tsx` (`comp-downstream-channel`) |

### 7D. 6 Cover Subsistem (`OverviewPage.tsx`)

| ID Aset | File Target | Format & Ukuran | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-SUB01` | `images/subsystems/sub-reservoir-dam.webp` | `.webp` `800×360` | Render isometrik potongan Subsistem A (Waduk, Bendungan, Intake, Spillway) | `OverviewPage.tsx:213` (Portal Card Subsystem A) |
| `2D-SUB02` | `images/subsystems/sub-water-conveyance.webp` | `.webp` `800×360` | Render potongan memanjang Subsistem B (Headrace, Tunnel, Surge Tank, Penstock, MIV) | `OverviewPage.tsx:213` (Portal Card Subsystem B) |
| `2D-SUB03` | `images/subsystems/sub-turbine.webp` | `.webp` `800×360` | Render cutaway Subsistem C (Spiral Casing, Stay/Guide Vanes, Francis Runner, Shaft, Draft Tube) | `OverviewPage.tsx:213` (Portal Card Subsystem C) |
| `2D-SUB04` | `images/subsystems/sub-generator.webp` | `.webp` `800×360` | Render cutaway Subsistem D (24-Pole Rotor, Stator, Windings, Exciter, Bearings, Coolers) | `OverviewPage.tsx:213` (Portal Card Subsystem D) |
| `2D-SUB05` | `images/subsystems/sub-electrical-transmission.webp` | `.webp` `800×360` | Render isometrik Subsistem E (Busbar, GCB, GSU Transformer, AIS Switchyard, Pylon, Grid) | `OverviewPage.tsx:213` (Portal Card Subsystem E) |
| `2D-SUB06` | `images/subsystems/sub-discharge.webp` | `.webp` `800×360` | Render isometrik Subsistem F (Draft Tube Outlet, Tailrace Pool, Downstream River) | `OverviewPage.tsx:213` (Portal Card Subsystem F) |

### 7E. 9 Diagram Transformasi Energi Tahap Energy Journey (`EnergyJourneyPage.tsx`)

| ID Aset | File Target | Format & Ukuran | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-STG01` | `images/stages/stage-01-water-storage.svg` | `.svg` `600×220` | Skema visual River Inflow → Gravitational Potential Energy ($E_p = \rho V g H_{\text{gross}}$) | `EnergyJourneyPage.tsx:120` panel kanan (`stage-01-water-storage`) |
| `2D-STG02` | `images/stages/stage-02-water-intake.svg` | `.svg` `600×220` | Skema akselerasi lewat Trash Rack → Bellmouth Intake → Gate + rugi masuk $K_e v^2/2g$ | `EnergyJourneyPage.tsx:120` (`stage-02-water-intake`) |
| `2D-STG03` | `images/stages/stage-03-water-conveyance.svg` | `.svg` `600×220` | Skema konversi elevasi → tekanan penstock + buffer Surge Tank + rugi gesek Darcy-Weisbach | `EnergyJourneyPage.tsx:120` (`stage-03-water-conveyance`) |
| `2D-STG04` | `images/stages/stage-04-turbine-conversion.svg` | `.svg` `600×220` | Skema aliran spiral → wicket gates → torsi sudu Francis ($P_h \to P_m = P_h \eta_t$) | `EnergyJourneyPage.tsx:120` (`stage-04-turbine-conversion`) |
| `2D-STG05` | `images/stages/stage-05-mechanical-transmission.svg` | `.svg` `600×220` | Skema transmisi torsi vertikal di poros utama + bantalan film oli ($P_m = T\omega$) | `EnergyJourneyPage.tsx:120` (`stage-05-mechanical-transmission`) |
| `2D-STG06` | `images/stages/stage-06-electrical-generation.svg` | `.svg` `600×220` | Skema induksi elektromagnetik 24 kutub (Faraday) + penolakan panas pendingin ($P_m \to P_e$) | `EnergyJourneyPage.tsx:120` (`stage-06-electrical-generation`) |
| `2D-STG07` | `images/stages/stage-07-voltage-transformation.svg` | `.svg` `600×220` | Skema penaikan tegangan $11\text{ kV} \to 132\text{ kV}$ + perbandingan pengurangan rugi $I^2R >100\times$ | `EnergyJourneyPage.tsx:120` (`stage-07-voltage-transformation`) |
| `2D-STG08` | `images/stages/stage-08-power-transmission.svg` | `.svg` `600×220` | Skema propagasi daya 3 fasa lewat Switchyard & ACSR ke beban Grid ($P_{\text{delivered}} = \min(P_e, P_{\text{load}})$) | `EnergyJourneyPage.tsx:120` (`stage-08-power-transmission`) |
| `2D-STG09` | `images/stages/stage-09-water-discharge.svg` | `.svg` `600×220` | Skema pemulihan tekanan Draft Tube + pengembalian 100% massa air ke Tailrace & Sungai | `EnergyJourneyPage.tsx:120` (`stage-09-water-discharge`) |

### 7F. 5 Diagram Visual Mode Inspeksi Francis Runner (`AnatomyToolbar.tsx` / `ComponentInspector.tsx`)

| ID Aset | File Target | Format & Ukuran | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-RM01` | `images/runner-modes/runner-mode-normal.svg` | `.svg` `320×180` | Ilustrasi rakitan normal runner di dalam distributor & spiral casing | `ComponentInspector.tsx:108` & tooltip `AnatomyToolbar.tsx:8` (`normal`) |
| `2D-RM02` | `images/runner-modes/runner-mode-exploded.svg` | `.svg` `320×180` | Ilustrasi pemisahan aksial head cover, stay/guide vanes, crown, blades, band, dan draft tube | `AnatomyToolbar.tsx:8` (`exploded`) |
| `2D-RM03` | `images/runner-modes/runner-mode-cross-section.svg` | `.svg` `320×180` | Ilustrasi potongan setengah bidang vertikal menembus volute hingga poros | `AnatomyToolbar.tsx:8` (`cross_section`) |
| `2D-RM04` | `images/runner-modes/runner-mode-blade-inspection.svg` | `.svg` `320×180` | Ilustrasi close-up 1 sudu dengan vektor Leading Edge (radial) → Trailing Edge (aksial) | `AnatomyToolbar.tsx:8` (`blade_inspection`) |
| `2D-RM05` | `images/runner-modes/runner-mode-water-flow.svg` | `.svg` `320×180` | Ilustrasi jalur streamline tangensial-radial-aksial menembus volute transparan | `AnatomyToolbar.tsx:8` (`water_flow`) |

---

## KATEGORI 8: Diagram Edukatif Technical Library, Failure Modes & Skenario Simulator

### 8A. 9 Diagram Konsep Glosarium (`data/reference-data/glossary-and-refs.json` → `TechnicalLibraryPage.tsx`)

| ID Aset | File Target | Glossary ID | Isi Diagram Edukatif | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-GL01` | `images/library/glossary-net-head.svg` | `term-net-head` | Perbandingan Gross Head ($Z_{\text{hw}} - Z_{\text{tw}}$) vs Net Head ($H$) dengan batang pengurang friction loss $\Delta H_{\text{loss}}$ | `TechnicalLibraryPage.tsx:108` kartu glosarium `term-net-head` |
| `2D-GL02` | `images/library/glossary-bep.svg` | `term-bep` | Kurva efisiensi vs debit ($Q/Q_{\text{BEP}}$) menandai zona optimal BEP + perbandingan karakteristik Pelton, Francis, dan Kaplan | `TechnicalLibraryPage.tsx:108` kartu `term-bep` |
| `2D-GL03` | `images/library/glossary-wicket-gates.svg` | `term-wicket-gates` | Tampak atas kaskade 20 wicket gate pada bukaan 20%, 85% (BEP), dan 100% + vektor sudut pusaran masuk runner | `TechnicalLibraryPage.tsx:108` kartu `term-wicket-gates` |
| `2D-GL04` | `images/library/glossary-draft-tube.svg` | `term-draft-tube` | Aplikasi persamaan Bernoulli antara outlet runner (tekanan sub-atmosferik) & outlet tailrace (kecepatan rendah) | `TechnicalLibraryPage.tsx:108` kartu `term-draft-tube` |
| `2D-GL05` | `images/library/glossary-cavitation.svg` | `term-cavitation` | Mekanisme terbentuk & pecahnya gelembung uap ($p < p_v$, bilangan Thoma $\sigma$) + ilustrasi helical vortex rope di beban rendah (<50%) | `TechnicalLibraryPage.tsx:108` kartu `term-cavitation` |
| `2D-GL06` | `images/library/glossary-water-hammer.svg` | `term-water-hammer` | Gelombang kejut tekanan Joukowsky ($\Delta p = \rho a \Delta v$) saat penutupan cepat & cara Surge Tank meredam osilasi | `TechnicalLibraryPage.tsx:108` kartu `term-water-hammer` |
| `2D-GL07` | `images/library/glossary-synchronous-speed.svg` | `term-synchronous-speed` | Visualisasi kunci kecepatan sinkron ($n_s = 120f/N_p$: 24 kutub = 250 rpm @ 50 Hz) vs perubahan sudut torsi/daya saat beban berubah | `TechnicalLibraryPage.tsx:108` kartu `term-synchronous-speed` |
| `2D-GL08` | `images/library/glossary-excitation.svg` | `term-excitation` | Loop kendali AVR (sensor tegangan terminal → thyristor rectifier → arus DC $I_f$ → fluks rotor → kontrol tegangan & daya reaktif MVAR) | `TechnicalLibraryPage.tsx:108` kartu `term-excitation` |
| `2D-GL09` | `images/library/glossary-step-up.svg` | `term-step-up` | Infografis perbandingan transmisi 44,5 MW pada 11 kV (`~2.340 A`) vs 132 kV (`~195 A`) → rugi panas $I^2R$ turun `144×`! | `TechnicalLibraryPage.tsx:108` kartu `term-step-up` |

### 8B. 5 Infografis Visualisasi Persamaan Inti (`TechnicalLibraryPage.tsx:148`)

| ID Aset | File Target | Equation ID | Isi Infografis | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-EQ01` | `images/library/equation-gate-flow.svg` | `eq-gate-flow` | Diagram visual hukum orifice $Q_{\text{avail}} \propto u_{\text{gv}}\sqrt{H}$ | `TechnicalLibraryPage.tsx:149` (`eq-gate-flow`) |
| `2D-EQ02` | `images/library/equation-hydraulic-power.svg` | `eq-hydraulic-power` | Diagram blok massa air $\rho Q$ jatuh setinggi $H$ menghasilkan $P_h = \rho g Q H$ | `TechnicalLibraryPage.tsx:149` (`eq-hydraulic-power`) |
| `2D-EQ03` | `images/library/equation-mechanical-power.svg` | `eq-mechanical-power` | Diagram konversi $P_h \to P_m$ (dengan $\eta_t$) & relasi torsi $T = P_m/\omega$ | `TechnicalLibraryPage.tsx:149` (`eq-mechanical-power`) |
| `2D-EQ04` | `images/library/equation-sync-speed.svg` | `eq-sync-speed` | Visual gelombang sinus 3 fasa 50 Hz yang dihasilkan oleh 12 pasang kutub pada 250 rpm | `TechnicalLibraryPage.tsx:149` (`eq-sync-speed`) |
| `2D-EQ05` | `images/library/equation-electrical-power.svg` | `eq-electrical-power` | Diagram Sankey kaskade lengkap $P_h \to P_m \to P_e \to P_{\text{delivered}}$ beserta cabang rugi-rugi | `TechnicalLibraryPage.tsx:149` (`eq-electrical-power`) & `EngineeringInsightsPage.tsx` |

### 8C. 8 Ilustrasi Mode Kegagalan & Pemeliharaan (Tab `Failure & Maint.` di `ComponentInspector.tsx:320`)

| ID Aset | File Target | Format | Deskripsi Ilustrasi Kegagalan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-FM01` | `images/library/failure-cavitation-pitting.svg` | `.svg` `480×260` | Erosi pitting mikro pada sisi hisap trailing edge sudu Francis & prosedur las perbaikan stainless | `ComponentInspector.tsx:320` (`comp-runner`, `comp-runner-blades`, `comp-draft-tube`) |
| `2D-FM02` | `images/library/failure-vortex-rope.svg` | `.svg` `480×260` | Pusaran tali uap asimetris di draft tube saat beban parsial & pulsasi tekanan mekanis | `ComponentInspector.tsx:320` (`comp-draft-tube`, `comp-runner`) & `GenerationSimulatorPage` warning |
| `2D-FM03` | `images/library/failure-stator-corona.svg` | `.svg` `480×260` | Pelepasan sebagian (partial discharge) & degradasi isolasi VPI pada slot stator | `ComponentInspector.tsx:320` (`comp-stator-winding`, `comp-stator`) |
| `2D-FM04` | `images/library/failure-bearing-wiping.svg` | `.svg` `480×260` | Rusaknya lapisan film oli tipis → kontak logam & keausan lapisan Babbitt tilting pad | `ComponentInspector.tsx:320` (`comp-bearings`, `comp-main-shaft`) |
| `2D-FM05` | `images/library/failure-water-hammer-buckling.svg` | `.svg` `480×260` | Tekanan lebih / vakum kolaps pipa penstock akibat penutupan darurat tanpa buffer surge tank | `ComponentInspector.tsx:320` (`comp-penstock`, `comp-surge-tank`, `comp-main-inlet-valve`) |
| `2D-FM06` | `images/library/failure-trash-rack-clogging.svg` | `.svg` `480×260` | Penumpukan kayu/sampah meningkatkan beda tekanan $\Delta P$ & risiko keruntuhan kisi | `ComponentInspector.tsx:320` (`comp-trash-rack`, `comp-water-intake`) |
| `2D-FM07` | `images/library/failure-dam-uplift-asr.svg` | `.svg` `480×260` | Tekanan angkat air pori fondasi (uplift) & retak ekspansi Alkali-Silica Reaction pada beton bendungan | `ComponentInspector.tsx:320` (`comp-dam`, `comp-spillway`) |
| `2D-FM08` | `images/library/failure-transformer-buchholz.svg` | `.svg` `480×260` | Terbentuknya gas panas akibat busur/overheating internal kumparan GSU yang memicu pelampung relai Buchholz | `ComponentInspector.tsx:320` (`comp-step-up-transformer`, `comp-circuit-breaker`) |

### 8D. 6 Visual Kartu Skenario Simulator (`data/simulation-scenarios/scenarios.json` → `ControlDeck.tsx` & `EngineeringInsightsPage.tsx`)

| ID Aset | File Target | Scenario ID | Deskripsi Mini Visual | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `2D-SC01` | `images/scenarios/scenario-a-normal.svg` | `scenario-a-normal` | Titik operasi tepat di puncak BEP (`85 m`, `60 m³/s`, reserve hijau `+4.55 MW`) | `ControlDeck.tsx:148` & `EngineeringInsightsPage.tsx:345` |
| `2D-SC02` | `images/scenarios/scenario-b-reduced-flow.svg` | `scenario-b-reduced-flow` | Wicket gate 50%, titik operasi turun ke zona part-load, bar defisit merah | `ControlDeck.tsx:148` & `EngineeringInsightsPage.tsx:345` |
| `2D-SC03` | `images/scenarios/scenario-c-reduced-head.svg` | `scenario-c-reduced-head` | Muka air waduk surut (`55 m`), kapasitas orifice menyusut, daya turun ~50% | `ControlDeck.tsx:148` & `EngineeringInsightsPage.tsx:345` |
| `2D-SC04` | `images/scenarios/scenario-d-efficiency-degradation.svg` | `scenario-d-efficiency-degradation` | Kurva efisiensi bergeser turun (keausan sudu & pendingin), blok rugi melebar | `ControlDeck.tsx:148` & `EngineeringInsightsPage.tsx:345` |
| `2D-SC05` | `images/scenarios/scenario-e-load-variation.svg` | `scenario-e-load-variation` | Beban grid `48 MW` melewati batas kapasitas `44.55 MW`, RPM terkunci `250 rpm` | `ControlDeck.tsx:148` & `EngineeringInsightsPage.tsx:345` |
| `2D-SC06` | `images/scenarios/scenario-f-fixed-manual.svg` | `scenario-f-fixed-manual` | Garis datar efisiensi konstan (`0.91 / 0.97`) untuk verifikasi hitung tangan buku teks | `ControlDeck.tsx:148` |

---

## KATEGORI 9: Branding DENRYU, Favicon, PWA, Social/OG Cards & Font Offline

### 9A. Sistem Logo & Identitas Brand (5 Aset)

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `BRD-01` | `images/brand/denryu-logo-mark.svg` | `.svg` (`32×32` viewBox), stroke tajam `#36C5D9` + aksen `#F5B942` | Ikon simbol kustom DENRYU (perpaduan geometris pusaran sudu Francis + kilatan arus listrik / karakter stilistik 電流) | `AppShell.tsx:37` (menggantikan ikon generik `<Cpu />` di pojok kiri atas navbar!) |
| `BRD-02` | `images/brand/denryu-logo-horizontal-dark.svg` | `.svg` (`240×48`) | Lockup horizontal: Logo Mark + wordmark `DENRYU` (`Space Grotesk`) + aksen halus `電流` + sublabel `FRANCIS HYDRO DIGITAL TWIN` | `OverviewPage.tsx:63` hero header & dokumen/presentasi |
| `BRD-03` | `images/brand/denryu-logo-stacked.svg` | `.svg` (`200×200`) | Lockup vertikal untuk splash screen / loading screen / poster | `LoadingState` & cover laporan PDF |
| `BRD-04` | `images/brand/denryu-logo-monochrome.svg` | `.svg` (putih & hitam solid) | Varian monokrom untuk cetak, watermark diagram, dan header laporan | Template ekspor laporan & poster cetak |
| `BRD-05` | `images/brand/denryu-unit01-stamp.svg` | `.svg` (`180×44`) | Emblem badge teknis bergaya plat mesin (`UNIT 01 · 50 HZ · SYNTHETIC MODEL`) | `AppShell.tsx:87` & sudut diagram 2D/poster |

### 9B. Favicon & PWA Package (8 Aset)

| ID Aset | File Target | Format & Ukuran | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `PWA-01` | `apps/web/public/favicon.svg` | `.svg` | Favicon vektor tajam logo mark DENRYU di latar `#0B1016` | `apps/web/index.html` (`<link rel="icon" type="image/svg+xml" href="/favicon.svg">`) |
| `PWA-02` | `apps/web/public/favicon.ico` | `.ico` (`16×16`, `32×32`, `48×48`) | Fallback favicon multi-resolusi untuk browser lama | `apps/web/index.html` |
| `PWA-03` | `apps/web/public/icons/favicon-16x16.png` | `.png` `16×16` | Favicon raster kecil tab browser | `apps/web/index.html` |
| `PWA-04` | `apps/web/public/icons/favicon-32x32.png` | `.png` `32×32` | Favicon raster standar tab browser | `apps/web/index.html` |
| `PWA-05` | `apps/web/public/apple-touch-icon.png` | `.png` `180×180` | Ikon home-screen iOS/iPadOS | `apps/web/index.html` (`<link rel="apple-touch-icon">`) |
| `PWA-06` | `apps/web/public/icons/icon-192.png` | `.png` `192×192` | Ikon aplikasi PWA standar | `apps/web/public/site.webmanifest` |
| `PWA-07` | `apps/web/public/icons/icon-512.png` | `.png` `512×512` | Ikon aplikasi PWA resolusi tinggi | `apps/web/public/site.webmanifest` |
| `PWA-08` | `apps/web/public/icons/icon-maskable-512.png` & `site.webmanifest` | `.png` `512×512` (safe-zone 80%) + `.webmanifest` JSON | Ikon adaptif Android maskable + file manifest PWA (`theme_color: "#0B1016"`, `background_color: "#0B1016"`) | `apps/web/index.html` (`<link rel="manifest" href="site.webmanifest">`) |

### 9C. Social Preview, Open Graph & Repository Banners (4 Aset)

| ID Aset | File Target | Format & Ukuran | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `SOC-01` | `apps/web/public/social/og-image.png` | `.png` `1200×630` | Kartu Open Graph: render 3D cutaway PLTA DENRYU + judul `DENRYU — Power Plant Anatomy & Energy Systems Explorer` + tagline + metrik 36 Components · 9 Stages · Rust/WASM | `apps/web/index.html` (`<meta property="og:image">`) |
| `SOC-02` | `apps/web/public/social/twitter-card.png` | `.png` `1200×600` | Varian kartu `summary_large_image` untuk X/Twitter & Discord | `apps/web/index.html` (`<meta name="twitter:image">`) |
| `SOC-03` | `docs/media/github-social-preview.png` | `.png` `1280×640` | Gambar pratinjau repositori GitHub (diunggah di GitHub Repo Settings → Social Preview) | Pengaturan repositori GitHub `Orls967/DenRyu` |
| `SOC-04` | `docs/media/readme-hero-banner.png` | `.png` `1600×720` | Banner header visual modern untuk bagian atas `README.md` | `README.md:19` |

### 9D. Self-Hosted Offline Fonts (10 File `.woff2` — Mendukung `OBJ-05` Offline-Core)

| ID Aset | File Target | Bobot & Subset | Lisensi | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `FNT-01`..`03` | `apps/web/public/fonts/space-grotesk-{500,600,700}.woff2` | Medium 500, SemiBold 600, Bold 700 (Latin) | SIL OFL 1.1 | `@font-face` di `apps/web/src/styles/tokens.css` (menggantikan CDN Google Fonts di `index.html:10` untuk Display & Section Heading) |
| `FNT-04`..`07` | `apps/web/public/fonts/inter-{400,500,600,700}.woff2` | Regular 400, Medium 500, SemiBold 600, Bold 700 (Latin) | SIL OFL 1.1 | `@font-face` di `tokens.css` (Body copy & Component Title) |
| `FNT-08`..`10` | `apps/web/public/fonts/jetbrains-mono-{400,500,600}.woff2` | Regular 400, Medium 500, SemiBold 600 (Latin + tabular nums) | SIL OFL 1.1 | `@font-face` di `tokens.css` (Numerical readouts `tabular-nums`, technical labels, component IDs) |

---

## KATEGORI 10: Custom Technical SVG Icon Pack & UI Micro-Graphics (92 Aset `.svg`)

> Semua ikon memakai grid seragam `24×24` (stroke `1.5px`, `currentColor`, ujung garis presisi bergaya blueprint teknik) agar tampil konsisten dengan tema lab gelap DENRYU.

### 10A. 6 Ikon Subsistem Kustom (`icons/subsystems/`)

| ID Aset | File Target | Subjek Visual | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|
| `ICO-SUB01` | `icons/subsystems/icon-sub-reservoir-dam.svg` | Profil bendungan + muka air waduk | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem A) |
| `ICO-SUB02` | `icons/subsystems/icon-sub-water-conveyance.svg` | Pipa penstock miring + menara surge tank | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem B) |
| `ICO-SUB03` | `icons/subsystems/icon-sub-turbine.svg` | Spiral volute + sudu turbin Francis | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem C) |
| `ICO-SUB04` | `icons/subsystems/icon-sub-generator.svg` | Rotor kutub menonjol di dalam stator + simbol `~` | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem D) |
| `ICO-SUB05` | `icons/subsystems/icon-sub-electrical-transmission.svg` | Menara transmisi HV + kumparan transformator | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem E) |
| `ICO-SUB06` | `icons/subsystems/icon-sub-discharge.svg` | Siku draft tube + gelombang saluran tailrace | `HierarchyTree.tsx:78` & `OverviewPage.tsx:219` (Subsystem F) |

### 10B. 36 Ikon Siluet Komponen Kanonik (`icons/components/icon-comp-*.svg`)

> Dipasang di tiap baris pohon `HierarchyTree.tsx:129`, header `ComponentInspector.tsx:73`, chip relasi upstream/downstream (`ComponentInspector.tsx:210,240`), chip warning (`GenerationSimulatorPage.tsx:177`), dan chip komponen aktif (`EnergyJourneyPage.tsx:200`).

- **Subsistem A (6 ikon):** `ICO-C01` `icon-comp-reservoir.svg`, `ICO-C02` `icon-comp-dam.svg`, `ICO-C03` `icon-comp-water-intake.svg`, `ICO-C04` `icon-comp-trash-rack.svg`, `ICO-C05` `icon-comp-intake-gate.svg`, `ICO-C06` `icon-comp-spillway.svg`
- **Subsistem B (5 ikon):** `ICO-C07` `icon-comp-headrace.svg`, `ICO-C08` `icon-comp-pressure-tunnel.svg`, `ICO-C09` `icon-comp-surge-tank.svg`, `ICO-C10` `icon-comp-penstock.svg`, `ICO-C11` `icon-comp-main-inlet-valve.svg`
- **Subsistem C (7 ikon):** `ICO-C12` `icon-comp-spiral-casing.svg`, `ICO-C13` `icon-comp-stay-vanes.svg`, `ICO-C14` `icon-comp-guide-vanes.svg`, `ICO-C15` `icon-comp-runner.svg`, `ICO-C16` `icon-comp-runner-blades.svg`, `ICO-C17` `icon-comp-main-shaft.svg`, `ICO-C18` `icon-comp-draft-tube.svg`
- **Subsistem D (8 ikon):** `ICO-C19` `icon-comp-rotor.svg`, `ICO-C20` `icon-comp-stator.svg`, `ICO-C21` `icon-comp-field-winding.svg`, `ICO-C22` `icon-comp-stator-winding.svg`, `ICO-C23` `icon-comp-excitation-system.svg`, `ICO-C24` `icon-comp-bearings.svg`, `ICO-C25` `icon-comp-cooling-system.svg`, `ICO-C26` `icon-comp-generator-housing.svg`
- **Subsistem E (7 ikon):** `ICO-C27` `icon-comp-generator-terminal.svg`, `ICO-C28` `icon-comp-busbar.svg`, `ICO-C29` `icon-comp-circuit-breaker.svg`, `ICO-C30` `icon-comp-step-up-transformer.svg`, `ICO-C31` `icon-comp-switchyard.svg`, `ICO-C32` `icon-comp-transmission-line.svg`, `ICO-C33` `icon-comp-electrical-grid.svg`
- **Subsistem F (3 ikon):** `ICO-C34` `icon-comp-draft-tube-outlet.svg`, `ICO-C35` `icon-comp-tailrace.svg`, `ICO-C36` `icon-comp-downstream-channel.svg`

### 10C. 9 Ikon Tahap Energy Journey (`icons/stages/`)

Dipasang pada tombol stepper bar bawah `EnergyJourneyPage.tsx:310` & 7-step chain `OverviewPage.tsx:184`:
- `ICO-ST01` `icon-stage-01-storage.svg` (Elevasi air & panah potensial $E_p$)
- `ICO-ST02` `icon-stage-02-intake.svg` (Kisi saringan + corong masuk)
- `ICO-ST03` `icon-stage-03-conveyance.svg` (Pipa tekan + indikator bar tekanan)
- `ICO-ST04` `icon-stage-04-turbine.svg` (Pusaran air memutar rotor sudu)
- `ICO-ST05` `icon-stage-05-shaft.svg` (Poros vertikal + panah rotasi torsi)
- `ICO-ST06` `icon-stage-06-generator.svg` (Fluks magnet + gelombang sinus AC)
- `ICO-ST07` `icon-stage-07-transformer.svg` (Kumparan ganda step-up `V1 → V2`)
- `ICO-ST08` `icon-stage-08-transmission.svg` (Pylon HV + sambungan grid)
- `ICO-ST09` `icon-stage-09-discharge.svg` (Difuser keluar + tanda 100% konservasi air)

### 10D. 5 Ikon Mode Inspeksi Francis Runner (`icons/runner-modes/`)

Dipasang pada Francis Runner Inspection Bar di `AnatomyToolbar.tsx:157`:
- `ICO-RM01` `icon-mode-normal.svg` (Rakitan utuh)
- `ICO-RM02` `icon-mode-exploded.svg` (Lapisan terpisah aksial ke atas/bawah)
- `ICO-RM03` `icon-mode-cross-section.svg` (Silinder terpotong setengah dengan bidang potong)
- `ICO-RM04` `icon-mode-blade-closeup.svg` (Kaca pembesar + profil 1 sudu melengkung)
- `ICO-RM05` `icon-mode-water-flow.svg` (Garis streamline melingkar menembus runner)

### 10E. 6 Ikon Jenis Relasi Komponen (`icons/relations/`)

Dipasang pada badge `relation.kind` di tab `Relations` (`ComponentInspector.tsx:217,247`):
- `ICO-REL01` `icon-rel-hydraulic-flow.svg` (`hydraulic_flow`)
- `ICO-REL02` `icon-rel-mechanical-coupling.svg` (`mechanical_coupling`)
- `ICO-REL03` `icon-rel-electromagnetic.svg` (`electromagnetic`)
- `ICO-REL04` `icon-rel-electrical-power.svg` (`electrical_power`)
- `ICO-REL05` `icon-rel-structural-support.svg` (`structural_support`)
- `ICO-REL06` `icon-rel-thermal-cooling.svg` (`thermal_cooling`)

### 10F. 8 Ikon Warning Code Simulator (`icons/warnings/`)

Dipasang pada strip peringatan `GenerationSimulatorPage.tsx:165` menggantikan ikon generik `<AlertTriangle />`:
- `ICO-W01` `icon-warn-flow-constrained.svg` (`FLOW_CONSTRAINED_BY_GATE_OR_HEAD`)
- `ICO-W02` `icon-warn-low-head.svg` (`LOW_HEAD_OPERATING_LIMIT`)
- `ICO-W03` `icon-warn-high-head.svg` (`HIGH_HEAD_STRUCTURAL_LIMIT`)
- `ICO-W04` `icon-warn-cavitation-risk.svg` (`DEEP_PART_LOAD_CAVITATION_RISK` — gelembung kavitasi pada sudu!)
- `ICO-W05` `icon-warn-load-deficit.svg` (`INSUFFICIENT_GENERATION_FOR_LOAD` — neraca beban defisit)
- `ICO-W06` `icon-warn-power-clamped.svg` (`POWER_CEILING_CLAMPED` — batas atas daya tercapai)
- `ICO-W07` `icon-warn-motoring-risk.svg` (`ZERO_FLOW_MOTORING_RISK` — arus balik ke generator)
- `ICO-W08` `icon-warn-startup-unsync.svg` (`STARTUP_UNSYNCHRONIZED` — breaker terbuka / synchroscope)

### 10G. 5 Ikon Operating Condition (`icons/conditions/`)

Dipasang di pemilih kondisi operasi `ControlDeck.tsx:72,280`:
- `ICO-OP01` `icon-cond-startup.svg` (`startup` — ramp-up kecepatan)
- `ICO-OP02` `icon-cond-normal.svg` (`normal` — grid-tied nominal)
- `ICO-OP03` `icon-cond-partial-load.svg` (`partial_load` — bukaan parsial)
- `ICO-OP04` `icon-cond-high-load.svg` (`high_load` — beban puncak)
- `ICO-OP05` `icon-cond-shutdown.svg` (`shutdown` — penghentian terkendali)

### 10H. 12 Ikon Camera Preset (`icons/cameras/`)

Dipasang di dropdown/menu preset kamera `AnatomyToolbar.tsx:44` (cocok 1-ke-1 dengan 12 preset di `apps/web/src/components-3d/presets.ts`):
- `ICO-CAM01`..`ICO-CAM12`: `full-plant`, `overview-hero`, `dam-overview`, `intake-submerged`, `conveyance-profile`, `turbine-cutaway`, `blade-inspection`, `shaft-coupling`, `generator-hall`, `transformer-bay`, `switchyard-grid`, `tailrace-exit`.

### 10I. 5 Ilustrasi UI State, Background Pattern & Custom Loader (`images/ui/`)

| ID Aset | File Target | Format | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `UI-01` | `images/ui/loader-francis-runner.svg` | `.svg` (siap animasi CSS rotate) | Siluet tampak atas Francis Runner 15 sudu menggantikan cincin spinner standar | `Primitives.tsx:163` (`LoadingState` di Overview, Simulator, Insights) |
| `UI-02` | `images/ui/empty-no-component.svg` | `.svg` `240×160` | Ilustrasi wireframe teknis kursor menunjuk potongan turbin | `ComponentInspector.tsx:44` (`EmptyState` saat belum ada komponen dipilih) |
| `UI-03` | `images/ui/empty-search-library.svg` | `.svg` `240×160` | Ilustrasi buku skematik + kaca pembesar kosong | `TechnicalLibraryPage.tsx:102` (`EmptyState` saat pencarian nihil) |
| `UI-04` | `images/ui/state-backend-offline.svg` | `.svg` `200×120` | Ilustrasi server FastAPI terputus namun client WASM tetap hijau aktif | `EngineeringInsightsPage.tsx:429` (notifikasi offline FastAPI graceful fallback) |
| `UI-05` | `images/ui/pattern-blueprint-grid.svg` | Tileable `.svg` `64×64` | Pola grid milimeter sangat tipis (`opacity 0.04`) untuk latar section kartu/header | `tokens.css` / `OverviewPage.tsx` / `TechnicalLibraryPage.tsx` |

---

## KATEGORI 11: Aset Audio — Soundscape Fisika Dinamis, SFX & Voiceover (26 Aset)

> Format direkomendasikan: `.ogg` (Opus/Vorbis untuk ukuran kecil & seamless loop) + fallback `.mp3` (Safari/iOS). Default aplikasi tetap **muted** sampai pengguna mengaktifkan tombol audio demi aksesibilitas & kenyamanan ruang kelas.

### 11A. 8 Loop Soundscape Fisika Dinamis (`audio/ambient/`)

| ID Aset | File Target | Spesifikasi | Deskripsi Audio | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `AUD-AMB01` | `audio/ambient/ambient-reservoir-water.ogg` | Seamless loop `15–20 s`, 48 kHz, -18 LUFS | Gemericik air waduk tenang & hembusan angin lembah bendungan | `EnergyJourneyPage` Stage 01 & `OverviewPage` saat kamera dekat waduk |
| `AUD-AMB02` | `audio/ambient/ambient-penstock-flow.ogg` | Seamless loop `10–15 s` | Desis dalam aliran air bertekanan tinggi di dalam pipa baja penstock | `EnergyJourneyPage` Stage 02–03 & saat memilih `comp-penstock` |
| `AUD-AMB03` | `audio/ambient/ambient-francis-turbine.ogg` | Seamless loop `10 s`, tonal bersih agar aman di-pitch-shift | Deru hidrodinamik + getaran lembut turbin Francis (pitch & volume dikendalikan `actualFlowRateM3s` & `angularSpeedRadS`) | `GenerationSimulatorPage` (ketika `isRunning`) & `EnergyJourneyPage` Stage 04 |
| `AUD-AMB04` | `audio/ambient/ambient-generator-50hz-hum.ogg` | Seamless loop `8 s`, fundamental 50 Hz + harmonik 100 Hz | Dengung elektromagnetik halus generator sinkron 24 kutub 250 rpm | `EnergyJourneyPage` Stage 06 & `GenerationSimulatorPage` (terkunci 50 Hz saat grid-tied!) |
| `AUD-AMB05` | `audio/ambient/ambient-transformer-hum.ogg` | Seamless loop `8 s`, 100 Hz magnetostriction | Dengung khas transformator daya GSU + hembusan lembut kipas pendingin ONAF | `EnergyJourneyPage` Stage 07 & saat fokus `comp-step-up-transformer` |
| `AUD-AMB06` | `audio/ambient/ambient-switchyard-corona.ogg` | Seamless loop `10 s` | Desis halus korona tegangan tinggi 132 kV di halaman switchyard outdoor | `EnergyJourneyPage` Stage 08 & saat fokus `comp-switchyard` / `comp-transmission-line` |
| `AUD-AMB07` | `audio/ambient/ambient-tailrace-river.ogg` | Seamless loop `15 s` | Aliran air tenang keluar draft tube menyatu ke sungai hilir | `EnergyJourneyPage` Stage 09 & saat fokus `comp-tailrace` / `comp-downstream-channel` |
| `AUD-AMB08` | `audio/ambient/ambient-spillway-cascade.ogg` | Seamless loop `12 s` | Gemuruh air melimpas saluran spillway & kolam olak | Saat memilih `comp-spillway` atau simulasi bypass banjir |

### 11B. 6 Efek Suara Operasi Simulator (`audio/sfx/`)

| ID Aset | File Target | Durasi | Deskripsi SFX | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `AUD-SIM01` | `audio/sfx/sfx-cavitation-crackle.ogg` | Seamless loop `6 s` | Derak/letupan tajam gelembung uap pecah khas kavitasi turbin (seperti kerikil dalam pipa) | `GenerationSimulatorPage` saat warning `DEEP_PART_LOAD_CAVITATION_RISK` aktif |
| `AUD-SIM02` | `audio/sfx/sfx-wicket-gate-servo.ogg` | One-shot `0.8 s` | Desis pendek aktuator hidrolik servomotor saat sudut guide vane berubah | `ControlDeck.tsx` saat slider `Guide Vane Opening` digeser |
| `AUD-SIM03` | `audio/sfx/sfx-breaker-close-trip.ogg` | One-shot `0.6 s` | Dentuman mekanis berat kontak GCB membuka/menutup | `ControlDeck.tsx` saat beralih ke `startup` / `normal` / `shutdown` |
| `AUD-SIM04` | `audio/sfx/sfx-turbine-startup-ramp.ogg` | One-shot `4.0 s` | Deru akselerasi poros naik perlahan dari 0 rpm ke kecepatan sinkron 250 rpm | `GenerationSimulatorPage` saat kondisi `startup` |
| `AUD-SIM05` | `audio/sfx/sfx-warning-chime.ogg` | One-shot `0.5 s` | Nada peringatan instrumen laboratorium non-mengganggu (soft dual-tone amber) | `GenerationSimulatorPage` saat warning baru muncul (mis. `INSUFFICIENT_GENERATION_FOR_LOAD`) |
| `AUD-SIM06` | `audio/sfx/sfx-validation-reject.ogg` | One-shot `0.3 s` | Nada penolakan halus untuk input di luar batas fisika | `ControlDeck.tsx` saat validator WASM mengembalikan `validationErrors` |

### 11C. 3 Efek Suara Mikro UI (`audio/sfx/`)

| ID Aset | File Target | Durasi | Deskripsi SFX | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `AUD-UI01` | `audio/sfx/sfx-ui-select.ogg` | `0.12 s` | Klik presisi lembut saat memilih komponen 3D atau node tree | `ComponentGroup.tsx:89` & `HierarchyTree.tsx:128` |
| `AUD-UI02` | `audio/sfx/sfx-ui-explode-cut.ogg` | `0.35 s` | Suara gesekan mekanis halus saat mengaktifkan Exploded View / Section Cut | `AnatomyToolbar.tsx:69,79` |
| `AUD-UI03` | `audio/sfx/sfx-ui-stage-step.ogg` | `0.25 s` | Transisi bersih antar tahap di Energy Journey | `EnergyJourneyPage.tsx` saat `nextStage` / `prevStage` |

### 11D. 9 Klip Narasi Suara / Voiceover Energy Journey (`audio/voiceover/`)

> Membacakan `narrationText` secara persis dari `data/energy-journey/stages.json` (bisa dibuat versi Bahasa Inggris `en/` sesuai teks aplikasi, plus opsional Bahasa Indonesia `id/`). Durasi tiap klip selaras dengan `defaultDwellSeconds` (`4.5–6.0 s` atau sedikit diperpanjang saat voiceover aktif).

- `AUD-VO01` `audio/voiceover/en/vo-stage-01-water-storage.mp3` — *"Energy starts with elevation..."* (`stages.json:26`)
- `AUD-VO02` `audio/voiceover/en/vo-stage-02-water-intake.mp3` — *"Before entering the powerhouse tunnels..."* (`stages.json:53`)
- `AUD-VO03` `audio/voiceover/en/vo-stage-03-water-conveyance.mp3` — *"Descending the steel penstock concentrates..."* (`stages.json:80`)
- `AUD-VO04` `audio/voiceover/en/vo-stage-04-turbine-conversion.mp3` — *"Inside the spiral casing, water wraps evenly..."* (`stages.json:107`)
- `AUD-VO05` `audio/voiceover/en/vo-stage-05-mechanical-transmission.mp3` — *"The vertical steel main shaft delivers..."* (`stages.json:134`)
- `AUD-VO06` `audio/voiceover/en/vo-stage-06-electrical-generation.mp3` — *"Inside the generator barrel, DC-excited rotor poles..."* (`stages.json:161`)
- `AUD-VO07` `audio/voiceover/en/vo-stage-07-voltage-transformation.mp3` — *"Power cannot travel miles efficiently at 11,000 volts..."* (`stages.json:188`)
- `AUD-VO08` `audio/voiceover/en/vo-stage-08-power-transmission.mp3` — *"Through the switchyard's high-voltage breakers..."* (`stages.json:214`)
- `AUD-VO09` `audio/voiceover/en/vo-stage-09-water-discharge.mp3` — *"Electricity has reached the grid, yet not a single liter..."* (`stages.json:240`)

---

## KATEGORI 12: Media Dokumentasi, Showcase Animasi, Poster Cetak & Template Laporan (10 Aset)

| ID Aset | File Target | Format & Spesifikasi | Deskripsi Aset | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `DOC-01` | `docs/media/demo-overview-orbit.webm` (& `.gif`) | `1280×720`, 30 fps, `8 s` seamless loop | Video singkat orbit sinematik full-plant dengan aliran air & turbin berputar | `README.md` & dokumentasi showcase |
| `DOC-02` | `docs/media/demo-anatomy-explode-cut.webm` (& `.gif`) | `1280×720`, `8 s` | Demo scrub Explode 0→100% dan Section Cut sumbu Z menembus turbin & generator | `README.md` bagian `02 · Plant Anatomy` |
| `DOC-03` | `docs/media/demo-runner-5-modes.webm` (& `.gif`) | `1280×720`, `10 s` | Transisi 5 mode inspeksi Francis Runner (`Normal` → `Exploded` → `Cross-Section` → `Blade Close-Up` → `Flow Path`) | `README.md` bagian Francis Runner |
| `DOC-04` | `docs/media/demo-energy-journey-9stages.webm` (& `.gif`) | `1280×720`, `12 s` | Timelapse koreografi kamera Stage 01 sampai Stage 09 | `README.md` bagian `03 · Energy Journey` |
| `DOC-05` | `docs/media/demo-simulator-live.webm` (& `.gif`) | `1280×720`, `10 s` | Demo geser slider Head/Flow/Guide Vane yang langsung mengubah bukaan 3D, RPM, grafik & warning | `README.md` bagian `04 · Generation Simulator` |
| `DOC-06` | `docs/media/poster-denryu-plant-anatomy-a1.pdf` (& `.svg`/`.png`) | A1 300 DPI (`7016×9933` px) / Vector PDF | Poster edukasi laboratorium/museum sains: cutaway penuh 36 komponen berlabel, 6 subsistem, dan rantai energi 9 tahap | Bahan ajar dosen/pameran (`PRD.md` Persona P4) & tautan unduhan di `TechnicalLibraryPage.tsx` |
| `DOC-07` | `docs/media/poster-francis-turbine-deepdive.pdf` (& `.svg`) | A2 300 DPI / Vector PDF | Poster khusus anatomi Turbin Francis (potongan meridian, 15 sudu lengkung ganda, segitiga kecepatan Euler, kurva BEP & kavitasi) | Unduhan edukasi di `TechnicalLibraryPage.tsx` & `ComponentInspector` (`comp-runner`) |
| `DOC-08` | `docs/media/lab-worksheet-scenarios-a-f.pdf` | A4 Print-Ready PDF (light-friendly print palette) | Lembar kerja praktikum mahasiswa untuk menguji Skenario A–F di Generation Simulator & memverifikasi rumus tangan (Scenario F) | Tautan unduhan bahan ajar di `TechnicalLibraryPage.tsx` / `GenerationSimulatorPage.tsx` |
| `DOC-09` | `apps/web/public/images/brand/report-export-header.svg` | Vector `.svg` (`1200×180`) | Header & kop grafis laporan diagnostik (logo DENRYU + badge `SYNTHETIC EDUCATIONAL MODEL`) | `EngineeringInsightsPage.tsx` untuk fitur ekspor laporan PDF/Markdown (`PRD.md` §4.1) |
| `DOC-10` | `docs/media/architecture-system-diagram.svg` | Vector `.svg` (`1400×760`) | Diagram arsitektur grafis beresolusi tinggi (React + R3F + Web Worker + Rust/WASM + FastAPI + Canonical JSON) sebagai pendamping/upgrade Mermaid | `README.md` & `ARCHITECTURE.md` |

---

## Peta Cepat Pemasangan Berdasarkan Halaman & File Kodebase (Quick Mounting Matrix)

| Halaman / Modul Target | File Kodebase Utama | ID Aset yang Dipasang di Sini |
|---|---|---|
| **Global Shell, SEO & Offline Core** | `apps/web/index.html`, `AppShell.tsx`, `tokens.css`, `Primitives.tsx` | `BRD-01`..`05`, `PWA-01`..`08`, `SOC-01`..`02`, `FNT-01`..`10`, `UI-01`, `UI-05` |
| **3D Scene Global & Environment** | `PlantScene.tsx`, `StudioLighting.tsx`, `Powerhouse.tsx`, `plantModelLoader.ts`, `manifest.json`, `FlowVisualizers.tsx` | `3D-M01`..`M02`, `3D-ENV01`..`ENV14`, `ENV-01`..`ENV05`, `VFX-01`..`VFX-16`, `TEX-01`..`TEX-22`, `DEC-01`..`DEC-13` |
| **3D Subsystems A–F** | `SubAReservoirDam.tsx`, `SubBConveyance.tsx`, `SubCTurbine.tsx`, `SubDGenerator.tsx`, `SubEElectrical.tsx`, `SubFDischarge.tsx`, `structural.tsx` | `3D-A01`..`F03` (36 komponen), `3D-LOD01`..`LOD06`, `3D-P01`..`P14`, `TEX-01`..`22`, `DEC-01`..`13` |
| **2D Fallback (Non-WebGL2)** | `PlantSchematic2DFallback.tsx`, `WebGLBoundary.tsx` | `2D-S01` (master interactive SVG 36 komponen) |
| **01 · Overview (`/`)** | `OverviewPage.tsx` | `BRD-02`, `2D-SUB01`..`06`, `ICO-SUB01`..`06`, `ICO-ST01`..`09`, `AUD-AMB01` |
| **02 · Plant Anatomy (`/anatomy`)** | `PlantAnatomyPage.tsx`, `HierarchyTree.tsx`, `AnatomyToolbar.tsx`, `ComponentInspector.tsx` | `2D-T01`..`T36`, `2D-BP01`..`BP36`, `2D-RM01`..`05`, `2D-FM01`..`08`, `ICO-SUB01`..`06`, `ICO-C01`..`C36`, `ICO-RM01`..`05`, `ICO-REL01`..`06`, `ICO-CAM01`..`12`, `UI-02`, `AUD-UI01`..`02`, `ENV-02` |
| **03 · Energy Journey (`/journey`)** | `EnergyJourneyPage.tsx` | `2D-STG01`..`09`, `2D-S02`, `2D-S03`, `ICO-ST01`..`09`, `ICO-C01`..`C36`, `AUD-AMB01`..`08`, `AUD-VO01`..`09`, `AUD-UI03` |
| **04 · Generation Simulator (`/simulator`)** | `GenerationSimulatorPage.tsx`, `ControlDeck.tsx`, `SimulationCharts.tsx` | `2D-SC01`..`06`, `ICO-W01`..`08`, `ICO-OP01`..`05`, `TEX-22`, `VFX-07`, `AUD-AMB03`..`04`, `AUD-SIM01`..`06`, `DOC-08` |
| **05 · Engineering Insights (`/insights`)** | `EngineeringInsightsPage.tsx` | `2D-SC01`..`05`, `2D-EQ05`, `UI-04`, `DOC-09` |
| **06 · Technical Library (`/library`)** | `TechnicalLibraryPage.tsx` | `2D-GL01`..`09`, `2D-EQ01`..`05`, `2D-S02`, `2D-S03`, `UI-03`, `DOC-06`..`08` |
| **Dokumentasi & Repositori** | `README.md`, `ARCHITECTURE.md`, `assets/ASSET_LICENSE_LOG.md` | `SOC-03`..`04`, `DOC-01`..`07`, `DOC-10` |

---

## Rekomendasi Urutan Produksi Aset (Prioritas Bertahap)

1. **Gelombang 1 — Dampak Visual & Teknis Tertinggi (P0):**
   - `ENV-01` & `ENV-02` (Studio HDRI agar logam 3D langsung realistis)
   - `TEX-01`..`TEX-17` (Set tekstur PBR utama)
   - `3D-LOD01`..`LOD06` (6 model 3D hero Tier A: Spiral Casing, Runner, Runner Blades, Rotor, Stator Winding, Step-Up Transformer)
   - `BRD-01`..`02`, `PWA-01`..`08`, `SOC-01`..`02`, `FNT-01`..`10` (Brand, favicon, OG image, offline fonts)
2. **Gelombang 2 — Kelengkapan 3D, VFX & Detail Industri (P1):**
   - Sisa 30 komponen 3D (`3D-A01`..`F03`) + `3D-M01`/`M02` (Master GLB) + `3D-ENV01`..`06` (Powerhouse, Plinth, Valley)
   - `VFX-01`..`16` (Water normal/flow map, streamline ribbon, vortex rope kavitasi, shader)
   - `DEC-01`..`13` (Nameplates, panel AVR, signage 132 kV, mistar elevasi)
   - `2D-S01` (Upgrade 2D Schematic Fallback SVG)
3. **Gelombang 3 — Kedalaman Edukasi 2D & Ikon Kustom (P2):**
   - `2D-T01`..`T36` (36 thumbnail komponen) & `2D-SUB01`..`06` (6 cover subsistem)
   - `2D-GL01`..`09` (9 diagram glosarium), `2D-EQ01`..`05` (5 diagram rumus), `2D-STG01`..`09` (9 diagram tahap Energy Journey), `2D-RM01`..`05`
   - `ICO-SUB01`..`06`, `ICO-C01`..`C36`, `ICO-ST01`..`09`, `ICO-W01`..`08`, `ICO-REL01`..`06`, `UI-01`..`05`
4. **Gelombang 4 — Polish Maksimal, Audio, Blueprint & Print (P3):**
   - `2D-BP01`..`BP36` (36 blueprint potongan 2D komponen), `2D-FM01`..`08` (8 ilustrasi failure modes), `2D-SC01`..`06`
   - `AUD-AMB01`..`08`, `AUD-SIM01`..`06`, `AUD-UI01`..`03`, `AUD-VO01`..`09` (Audio & voiceover)
   - `DOC-01`..`10` (Video showcase README, poster cetak A1/A2, worksheet lab, template laporan)

---

## Checklist Verifikasi Sebelum Penyerahan Aset untuk Pemasangan

- [ ] Setiap model `.glb` tervalidasi di Three.js / glTF Validator tanpa error, skala `1 unit = 1 m`, pivot rotasi di `(0, y, 0)`, dan memiliki `extras.componentId` + `nodeName` tepat sesuai `apps/web/public/models/manifest.json`.
- [ ] Total poligon & ukuran file memenuhi budget `ASSET_GUIDELINES.md` §7 (`<= 180k tris`, `<= 12 MB` terkompresi Draco/Meshopt).
- [ ] Semua warna visual 2D/3D mengikuti palet gelap `DESIGN.md` §2 & §4 tanpa neon berlebihan.
- [ ] Semua aset eksternal (atau original) tercatat lengkap di `assets/ASSET_LICENSE_LOG.md` dengan lisensi yang diizinkan (`Original`, `CC0`, `CC-BY 4.0`, `MIT`, atau `Apache 2.0`).
