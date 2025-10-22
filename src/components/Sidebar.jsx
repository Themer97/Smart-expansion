
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend as ChartLegend
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, ChartLegend);

export default function Sidebar(){
  const { t, i18n } = useTranslation();
  const [areas, setAreas] = useState([]);

  useEffect(()=> {
    fetch('/src/data/paris_arrondissements.geojson').then(r=>r.json()).then(data=>{
      const arr = data.features.map(f=>f.properties);
      setAreas(arr);
    });
  },[]);

  const top3 = areas.slice().sort((a,b)=>b.score - a.score).slice(0,3);
  const chartData = {
    labels: top3.map(a=>a.name),
    datasets: [
      {
        label: t('score'),
        data: top3.map(a=>Math.round(a.score*100)),
        backgroundColor: 'rgba(0,180,255,0.8)'
      }
    ]
  };

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Smart Expansion</h1>
          <div className="text-sm text-gray-400">Proptech location finder — Paris</div>
        </div>
        <div>
          <button onClick={()=> i18n.changeLanguage(i18n.language==='en'?'fr':'en')} className="bg-blue-600 px-3 py-1 rounded text-sm">
            {t('toggle')}
          </button>
        </div>
      </div>

      {top3.map((a,idx)=>(
        <motion.div key={a.id} className="bg-gray-800 rounded-lg p-4 mb-4"
          initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay: idx*0.12 }}>
          <div className="flex items-center">
            <img src={a.photo} alt={a.name} className="card-img mr-4" />
            <div>
              <h2 className="font-semibold">{a.name}</h2>
              <div className="text-sm text-gray-300">{t('population')}: {a.population}</div>
              <div className="text-sm text-gray-300">{t('agencies')}: {a.agencies}</div>
              <div className="text-sm text-gray-300">{t('score')}: {a.score.toFixed(2)}</div>
            </div>
          </div>
          <p className="mt-3 text-gray-300 text-sm">{a.short}</p>
        </motion.div>
      ))}

      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="font-medium mb-2">{t('comparison')}</h3>
        <Bar data={chartData} options={{plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true,max:100}}}} />
      </div>

      <div className="mt-6 text-sm text-gray-400">
        <p>{t('about')}</p>
      </div>

      <div className="mt-4 text-xs text-gray-600">
        <div>Built by Thameur Saanouni</div>
      </div>
    </div>
  )
}
