
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Legend from './Legend';

function getColor(score){
  const low = [10,24,40];
  const high = [0,180,255];
  const mix = low.map((c,i)=> Math.round(c + (high[i]-c)*score));
  return `rgb(${mix.join(',')})`;
}

export default function MapView(){
  const [geo, setGeo] = useState(null);
  useEffect(()=> {
    fetch('/src/data/paris_arrondissements.geojson').then(r=>r.json()).then(setGeo);
  },[]);

  const style = feature => {
    const score = feature.properties.score || 0;
    return {
      fillColor: getColor(score),
      weight: 1,
      opacity: 0.9,
      color: '#06202b',
      fillOpacity: 0.7
    }
  }

  return (
    <div className="h-full p-4">
      <MapContainer center={[48.8566,2.3522]} zoom={12} style={{height:'100%', borderRadius:8}}>
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url='https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        />
        {geo && <GeoJSON data={geo} style={style}
          onEachFeature={(feature, layer) => {
            const p = feature.properties;
            layer.bindPopup(
              `<div style="color:#000">
                <h3>${p.name}</h3>
                <p><strong>Population:</strong> ${p.population}</p>
                <p><strong>Rent index:</strong> ${p.rent_index}</p>
                <p><strong>Agencies:</strong> ${p.agencies}</p>
                <p><strong>Score:</strong> ${p.score.toFixed(2)}</p>
                <p>${p.short}</p>
              </div>`
            );
            layer.bindTooltip(p.name, {direction: 'center', permanent:false, className:'bg-transparent'});
          }}
        />}
      </MapContainer>
      <Legend />
    </div>
  )
}
