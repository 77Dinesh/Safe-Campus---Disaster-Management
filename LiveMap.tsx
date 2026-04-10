import { Filter, Layers, Map as MapIcon, Maximize2, Navigation } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchDisasters } from '../api';

interface Disaster {
  disaster_id: number;
  type: string;
  location: string;
  lat: number;
  lng: number;
  severity: string;
  timestamp: string;
}

export function LiveMap() {
  const [disasters, setDisasters] = useState<Disaster[]>([]);

  useEffect(() => {
    fetchDisasters().then(setDisasters);
  }, []);

  const getMapCoordinates = (lat: number, lng: number) => {
    // Rough approximation for India map bounding box
    const maxLat = 37;
    const minLat = 8;
    const maxLng = 97;
    const minLng = 68;

    const top = ((maxLat - lat) / (maxLat - minLat)) * 100;
    const left = ((lng - minLng) / (maxLng - minLng)) * 100;

    return { top: `${Math.max(0, Math.min(100, top))}%`, left: `${Math.max(0, Math.min(100, left))}%` };
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl overflow-hidden relative">
      {/* Map Header/Controls */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start pointer-events-none">
        <div className="bg-[var(--color-bg-dark)]/80 backdrop-blur-md border border-[var(--color-panel-border)] rounded-lg p-2 flex gap-2 pointer-events-auto">
          {['Cyclone', 'Flood', 'Earthquake', 'Heatwave', 'Landslide'].map((filter) => (
            <button key={filter} className="px-3 py-1.5 text-xs font-medium bg-[var(--color-panel)] hover:bg-[var(--color-panel-hover)] border border-[var(--color-panel-border)] rounded text-gray-300 transition-colors">
              {filter}
            </button>
          ))}
        </div>
        
        <div className="flex flex-col gap-2 pointer-events-auto">
          <button className="p-2 bg-[var(--color-bg-dark)]/80 backdrop-blur-md border border-[var(--color-panel-border)] rounded-lg text-gray-300 hover:text-white hover:bg-[var(--color-panel)] transition-colors">
            <Layers className="w-5 h-5" />
          </button>
          <button className="p-2 bg-[var(--color-bg-dark)]/80 backdrop-blur-md border border-[var(--color-panel-border)] rounded-lg text-gray-300 hover:text-white hover:bg-[var(--color-panel)] transition-colors">
            <Navigation className="w-5 h-5" />
          </button>
          <button className="p-2 bg-[var(--color-bg-dark)]/80 backdrop-blur-md border border-[var(--color-panel-border)] rounded-lg text-gray-300 hover:text-white hover:bg-[var(--color-panel)] transition-colors">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Map Background Simulation */}
      <div className="flex-1 bg-[#02060D] relative w-full h-full">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, var(--color-secondary) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Map Grid Lines */}
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(var(--color-panel-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-panel-border) 1px, transparent 1px)', backgroundSize: '100px 100px', opacity: 0.2 }}></div>

        {/* Simulated Map Markers */}
        {disasters.map((disaster) => {
          const coords = getMapCoordinates(disaster.lat, disaster.lng);
          const colorVar = disaster.severity === 'CRITICAL' ? 'var(--color-critical)' : 
                           disaster.severity === 'WARNING' ? 'var(--color-warning)' : 
                           disaster.severity === 'ADVISORY' ? 'var(--color-advisory)' : 'var(--color-secondary)';
          
          return (
            <div key={disaster.disaster_id} className="absolute group cursor-pointer" style={{ top: coords.top, left: coords.left }}>
              <div className="w-6 h-6 rounded-full animate-ping absolute opacity-50" style={{ backgroundColor: colorVar }}></div>
              <div className="w-6 h-6 rounded-full border-2 border-white relative z-10 flex items-center justify-center" style={{ backgroundColor: colorVar }}>
                {disaster.severity === 'CRITICAL' && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              {/* Hover Card */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[var(--color-panel)] border rounded-lg p-3 hidden group-hover:block z-20 shadow-lg" style={{ borderColor: colorVar, boxShadow: `0 10px 15px -3px ${colorVar}33` }}>
                <div className="text-xs font-mono mb-1" style={{ color: colorVar }}>{disaster.severity}</div>
                <div className="font-bold text-sm mb-1">{disaster.type}</div>
                <div className="text-xs text-gray-400">{disaster.location}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-[var(--color-bg-dark)]/80 backdrop-blur-md border border-[var(--color-panel-border)] rounded-lg p-3 pointer-events-auto">
        <h4 className="text-xs font-mono text-gray-400 mb-2">SEVERITY LEGEND</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-[var(--color-critical)]"></div> Critical
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-[var(--color-warning)]"></div> Warning
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-[var(--color-advisory)]"></div> Advisory
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-[var(--color-safe)]"></div> Safe
          </div>
        </div>
      </div>
    </div>
  );
}
