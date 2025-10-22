
# Smart Expansion - Final Edition

Interactive React + Leaflet final project for "Smart Expansion – Proptech Business Location Finder for Paris".

## What is included
- Realistic arrondissement polygons (simplified) as GeoJSON
- Data metrics (population, agencies count, rent index, metro access) and computed score
- Dark-themed Leaflet map with gradient polygon fill
- Sidebar with top 3 cards, photos, mini bar chart, EN/FR toggle
- Legend, top3 filter, and smooth animations

## How to run (Windows)
1. Unzip the package.
2. Open a terminal in the project folder.
3. Run:
   ```
   npm install
   npm start
   ```
4. Open http://localhost:3000 in your browser.

## Notes
- The GeoJSON included is simplified for demo performance but uses realistic centroids and polygon-like shapes for arrondissements.
- You can replace `/src/data/paris_arrondissements.geojson` with official GeoJSON if you want full accuracy.

If you want, I can help you deploy this to Vercel and prepare the 1-page PDF and pitch text.
