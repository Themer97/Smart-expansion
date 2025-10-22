
import React from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';

export default function App() {
  return (
    <div className="h-screen flex">
      <div className="w-3/5">
        <MapView />
      </div>
      <div className="w-2/5 p-6 bg-gray-900">
        <Sidebar />
      </div>
    </div>
  );
}
