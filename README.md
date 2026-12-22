# 🗺️ Phanna Maps — Offline GPS & GIS Field Mapping

**Phanna Maps** គឺជាកម្មវិធីផែនទី **Offline GPS / GIS** (Progressive Web App) ដែលបង្កើតឡើងសម្រាប់ការងារល្បាតព្រៃឈើ ការកំណត់ព្រំប្រទល់ ការវាស់វែងទំហំដី និងការប្រមូលទិន្នន័យនិយាមកា **UTM Zone 48N / 48P (WGS84)** ដោយមិនចាំបាច់មានអ៊ីនធឺណិតពេលចុះដល់ទីតាំងផ្ទាល់។

🌐 **Live Web App:** [https://yansophanna168-pixel.github.io/Phanna.Maps/](https://yansophanna168-pixel.github.io/Phanna.Maps/)  
📦 **Repository:** `yansophanna168-pixel/Phanna.Maps`  
👨‍💻 **អ្នកអភិវឌ្ឍ (Author):** យ៉ាន សុផាន់ណា (Yan Sophanna) — មន្ត្រីឧទ្យានុរក្ស ប្រចាំស្នាក់ការត្រពាំងអក ដែនជម្រកសត្វព្រៃព្រៃឡង់ ខេត្តព្រះវិហារ

---

## ✨ មុខងារសំខាន់ៗ (Key Features)

### 1. 🧭 ប្រព័ន្ធនិយាមកា និងត្រីវិស័យ (GPS & Compass)
- បង្ហាញនិយាមកាផ្ទាល់ជា **UTM Zone 48N (WGS84)** និង **Lat/Lon (WGS84)**
- បង្ហាញកម្រិតលម្អៀង (Accuracy) និងកម្ពស់ (Elevation) ព្រមទាំងទិសដៅត្រីវិស័យ (`Heading Lock` និង `Reset North`)
- ប្តូរផ្ទាំងផែនទីបាន ៣ ប្រភេទ៖ **ផ្កាយរណប (Satellite)**, **ផ្លូវថ្នល់ (OSM)**, និង **សណ្ឋានដី (Topo)**

### 2. 📐 ការវាស់ទំហំដី & ទម្លាក់ UTM ចូលទាំងអស់ (Bulk Paste UTM)
- **ទម្លាក់ UTM ចូលទាំងអស់ & ចេញសណ្ឋានដី (Bulk Paste UTM):**
  - មានប៊ូតុង **Paste** ស្វ័យប្រវត្តិពី Clipboard
  - គាំទ្រការ Copy ពី Excel, Telegram ឬ Notepad (ទោះមានក្បៀស `,`, ដកឃ្លា ឬ `X: / Y:`)
  - **តម្រៀប X / Y ដោយស្វ័យប្រវត្តិ** ប្រសិនបើច្រឡំដាក់លេខ Northing (7 ខ្ទង់) មុន Easting (6 ខ្ទង់)
  - មានជម្រើសលុបចំណុចចាស់ រួចគូសសណ្ឋានដីថ្មី និង Zoom ចំកណ្តាលដីភ្លាមៗ
- **វាស់ទំហំដី (Area) & ចម្ងាយផ្លូវ (Distance):** ចុចផ្ទាល់លើផែនទី ឬអូសចំណុចមូលដើម្បីរំកិលកែសម្រួលជ្រុងដី
- គណនាទំហំជា **ហិកតា (ha)**, **ម៉ែត្រការ៉េ (m²)** និងបរិមាត្រ (**m / km**) ដោយស្វ័យប្រវត្តិ

### 3. 📄 នាំចេញប្លង់ផ្លូវការ (Official PDF & JPEG Export)
- បង្កើតឯកសារ **PDF** និងរូបភាព **JPEG** កម្រិតច្បាស់ **HD (A4 Landscape)**
- ភ្ជាប់មកជាមួយ៖
  - ចំណងជើងផែនទី (Font **Kh Metal Chrieng / Moul**)
  - ក្រឡាចត្រង្គ UTM Grid និងតារាងនិយាមកាជ្រុងដី (`ID`, `X`, `Y`)
  - សញ្ញាឈូតៗលើផ្ទៃដី (Hatched Pattern) និងជម្រើសបង្ហាញលេខហិកតាជា **លេខខ្មែរ**
  - សញ្ញាត្រីវិស័យទិសជើង (North Arrow) និងឡូហ្គោកម្មវិធី

### 4. 🗂️ ផែនទី Offline GeoPDF & ទិន្នន័យ Vector
- បញ្ចូល និងបើកឯកសារ **GeoPDF (`.pdf`)**, **KML**, និង **GeoJSON**
- អានកូអរដោនេស្វ័យប្រវត្តិ (**ISO 32000 GPTS/LPTS**, **OGC CTM Matrix**, និង **UTM 48N Auto-Grid Scan**)
- **តម្រង់ទីតាំងលម្អិត (Fine Alignment):** រំកិលលិច/កើត (W/E), ជើង/ត្បូង (N/S), បង្វិលមុំ (Rotation), និងទាញចំណុចកាកបាទឱ្យមកចំ GPS ពិត
- រក្សាទុកផែនទី Offline ក្នុង **IndexedDB** និងគ្រប់គ្រងភាពច្បាស់ (Opacity)

### 5. 🛣️ កត់ត្រាផ្លូវល្បាត (Tracks) & ចំណុចទីតាំង (POIs)
- កត់ត្រាផ្លូវល្បាត (**GPS Track Recording**) ជាមួយ **Background Keep-Alive** និង **Wake Lock**
- បោះចំណុចទីតាំង (**POIs**) តាមកាកបាទ ឬចុចលើផែនទី ព្រមទាំងរើសពណ៌ម្ជុលបាន
- អូសទៅឆ្វេង (Swipe Left) លើបញ្ជីផ្លូវ ឬ POIs ដើម្បី **Copy**, **Move** ឬ **Delete**
- នាំចេញទិន្នន័យជា **CSV (Excel / UTM 48P)** និង **GeoJSON (QGIS / Avenza)**

### 6. 🔐 គណនី & ការកំណត់ (Firebase Auth & Display)
- គាំទ្រការចូលគណនី / បង្កើតគណនីតាម **Email** ឬ **Phone OTP** តាមរយៈ **Firebase Authentication & Cloud Firestore**
- មានជម្រើស **Skip** ដើម្បីប្រើប្រាស់មុខងារ Offline ដោយផ្ទាល់
- **Profile Page:** កែឈ្មោះ, About, Username, លេខទូរស័ព្ទ និងដាក់រូបថតផ្ទាល់ខ្លួន
- **Display Settings:** ប្តូរ Theme (**Light / Dark / Auto**), ពណ៌កាកបាទ, ពណ៌ផ្ទៃដី, ពណ៌ខ្សែផ្លូវ, ពណ៌ GPS Dot និងបិទ/បើកញ័រ (`Vibrate on tap`)

---

## 📁 រចនាសម្ព័ន្ធឯកសារ (Repository Structure)

```text
Phanna.Maps/
├── index.html             # កូដកម្មវិធីមេ (UI, MapLibre GL, UTM, GeoPDF, PDF/JPEG Export, Firebase)
├── manifest.json          # ការកំណត់ PWA (Icons, Splash, Theme Color)
├── sw.js                  # Service Worker សម្រាប់ដំណើរការ Offline Cache
├── 1797735645605731.png   # ឡូហ្គោកម្មវិធី (512x512 App Icon & PDF Logo)
├── 1797735593167824.png   # រូបភាព Splash Screen & Fallback Logo
└── README.md              # ឯកសារណែនាំគម្រោង
