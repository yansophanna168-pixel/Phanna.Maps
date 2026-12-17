# Phanna Maps - Offline GPS & GeoPDF

**Phanna Maps** គឺជាកម្មវិធីផែនទី **Offline GPS (PWA & Android APK)** ដែលបង្កើតឡើងសម្រាប់ការងារវាស់វែងដីធ្លី ការល្បាតព្រៃឈើ និងការប្រើប្រាស់ផែនទី **GeoPDF** ដោយគ្មានអ៊ីនធឺណិត ជាមួយប្រព័ន្ធនិយាមកា **UTM Zone 48N (WGS84)**។

---

## មុខងារសំខាន់ៗ (Features)

* **ប្រព័ន្ធនិយាមកា UTM Zone 48N (WGS84):** បង្ហាញទីតាំង X (Easting), Y (Northing), កម្រិតលម្អៀង (Accuracy) និងកម្ពស់ (Elevation) ផ្ទាល់។
* **វាស់ទំហំដី & ចម្ងាយផ្លូវ (ឥតគិតថ្លៃ):**
  * ចុចវាស់ផ្ទាល់លើផែនទី ឬវាយបញ្ចូលលេខនិយាមកា X, Y (រួមទាំងការ Copy-Paste ច្រើនជួរព្រមគ្នា)។
  * គណនាទំហំជាហិកតា (ha), ម៉ែត្រការ៉េ (m²) និងបរិមាត្រជុំវិញ។
* **នាំចេញប្លង់ដីផ្លូវការ (PDF & JPEG HD):** ផលិតប្លង់ដីកម្រិតច្បាស់ A4 Landscape ដែលមានក្រឡាចត្រង្គ UTM, តារាងនិយាមកា, ត្រីវិស័យ និងស្លាកទំហំដី។
* **គាំទ្រផែនទី Offline GeoPDF:** បញ្ចូលឯកសារ `.pdf`, `.kml`, `.geojson` ដើម្បីប្រើប្រាស់ Offline ជាមួយមុខងារតម្រង់ទីតាំង (Fine Alignment & 4-Corner GCPs)។
* **កត់ត្រាផ្លូវល្បាត (GPS Tracking):** កត់ត្រាផ្លូវដើរ ឬជិះម៉ូតូ (រួមទាំងដំណើរការក្នុង Background) និងនាំចេញជា **CSV** ឬ **GeoJSON**។
* **ចំណុចទីតាំង (POIs):** បោះចំណុចចំកណ្តាលកាកបាទ រក្សាទុក និងប្តូរពណ៌ម្ជុលបានតាមចិត្ត។
* **ត្រីវិស័យ & Display Settings:** មុខងារ Heading Lock, របៀបពេលថ្ងៃ/ពេលយប់ (Day/Night/Auto) និងការកែពណ៌សញ្ញាផ្សេងៗ។

---

## រចនាសម្ព័ន្ធឯកសារ (Project Structure)

```text
├── index.html        # កូដកម្មវិធីមេ (HTML, CSS, JS)
├── manifest.json     # ការកំណត់ PWA / APK (ឈ្មោះ, ពណ៌, Icon)
├── sw.js             # Service Worker សម្រាប់ដំណើរការ Offline
├── logo_splash.png   # រូប Logo (512x512 px) សម្រាប់ App Icon និង Splash Screen
├── khqr.png          # រូបភាព KHQR សម្រាប់ផ្នែក Help & Support
├── package.json      # ការកំណត់សម្រាប់ Capacitor / Android Studio (ជម្រើស)
└── README.md         # ឯកសារណែនាំអំពីគម្រោង
