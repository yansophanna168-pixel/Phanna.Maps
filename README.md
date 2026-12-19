# Phanna Maps

Offline GIS and field navigation Progressive Web App (PWA) for forest patrol teams, boundary demarcation, and coordinate verification in **Prey Lang–Boeng Per Wildlife Sanctuary** (Preah Vihear Province, Cambodia)[span_0](start_span)[span_0](end_span).

- **Live URL:** `https://yansophanna168.github.io/Phanna-maps/`
- **Author:** Yan Sophanna (យ៉ាន សុផាន់ណា) — Park Ranger, Trapeang Ak Station
- **Coordinate Systems:** UTM Zone 48P / WGS84 (with offline GPS readout)

## Key Features

- **Offline-first PWA:** Service worker (`sw.js`) and Web App Manifest (`manifest.json`) caching UI assets, overlays, and local map data for field patrols without signal.
- **Georeferenced Overlays:** Support for GeoPDF / raster map overlays (such as `plws-map.png`) alongside Library and Settings views.
- **Field Navigation Tools:** Live coordinates, compass bearing, and reverse-bearing calculations between patrol points.
- **Android APK Packaging:** Ready to wrap via PWABuilder and sign/inspect with MT Manager for Android devices (including low-RAM field phones).

## Repository Structure

```text
Phanna-maps/
├── index.html          # Main app shell, splash screen, map & tool views
├── manifest.json       # PWA manifest (icons, screenshots, display mode)
├── sw.js               # Service worker for offline caching
├── Logo.png            # Brand logo
├── icon.svg            # Scalable app icon
└── plws-map.png        # Sanctuary map overlay asset
