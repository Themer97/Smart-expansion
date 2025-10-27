import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Popup,
  Tooltip,
  Marker
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Legend from './Legend';
import agenciesData from '../data/agencies.geojson';

// Function to generate electric blue gradient based on score (0–1)
function getColor(score) {
  const low = [10, 24, 40];      // Dark base
  const high = [0, 180, 255];    // Bright electric blue
  const mix = low.map((c, i) => Math.round(c + (high[i] - c) * score));
  return `rgb(${mix.join(',')})`;
}

export default function MapView() {
  const [geo, setGeo] = useState(null);

  useEffect(() => {
    fetch('/data/paris_arrondissements.geojson')
      .then((r) => r.json())
      .then(setGeo)
      .catch((err) => console.error('Error loading GeoJSON:', err));
  }, []);


  // Marker icon for agencies
  const markerIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [25, 25],
  });

  // Style for arrondissement polygons
  const style = (feature) => {
    const p = feature.properties;
    const score = p.score || 0.5;
    return {
      fillColor: getColor(score),
      weight: 1,
      opacity: 1,
      color: '#00334d',
      fillOpacity: 0.7,
    };
  };

  // Add popups and tooltips to each arrondissement
  const onEachFeature = (feature, layer) => {
    const p = feature.properties;
    const popupContent = `
      <div style="color:#000">
        <p><strong>Population:</strong> ${p.population ?? "N/A"}</p>
        <p><strong>Rent index:</strong> ${p.rent_index ?? "N/A"}</p>
        <p><strong>Agencies:</strong> ${p.agencies ?? "N/A"}</p>
        <p><strong>Score:</strong> ${p.score ? p.score.toFixed(2) : "N/A"}</p>
        <p>${p.short ?? ""}</p>
      </div>`;
    layer.bindPopup(popupContent);
    layer.bindTooltip(p.name, {
      direction: 'center',
      permanent: false,
      className: 'bg-transparent text-white font-semibold',
    });
  };

  return (
    <div className="h-full p-4">
      <MapContainer
        center={[48.8566, 2.3522]}
        zoom={12}
        style={{ height: '100%', borderRadius: 8 }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Arrondissement polygons */}
        {geo && <GeoJSON data={geo} style={style} onEachFeature={onEachFeature} />}

        {/* Agency markers */}
        {agenciesData?.features?.map((f, idx) => {
          const [lon, lat] = f.geometry.coordinates;
          return (
            <Marker key={idx} position={[lat, lon]} icon={markerIcon}>
              <Popup>
                <b>{f.properties.name}</b>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <Legend />
    </div>
  );
}
