import { ArrowRight, Activity, Shield, Users, Map as MapIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchStats, fetchDisasters } from '../api';
import { Map, MapMarker, MarkerContent, MarkerPopup, MapControls } from '../components/ui/mapcn/map';

export function HomeV2() {
  const [stats, setStats] = useState({ activeAlerts: 0, activeDisasters: 0, participatingInstitutions: 0 });
  const [disasters, setDisasters] = useState<any[]>([]);

  useEffect(() => {
    fetchStats().then(setStats);
    fetchDisasters().then(setDisasters);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Left Panel: Content */}
      <div className="w-full lg:w-1/3 flex flex-col justify-between bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-2xl p-8 overflow-y-auto">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-critical)]/10 border border-[var(--color-critical)]/20 text-[var(--color-critical)] text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--color-critical)] animate-pulse"></span>
            SYSTEM ACTIVE
          </div>
          
          <h1 className="text-4xl font-heading font-bold text-white leading-tight mb-4">
            Real-Time Crisis Intelligence
          </h1>
          <p className="text-gray-400 mb-8">
            Advanced disaster monitoring and response coordination for educational institutions nationwide.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded-xl p-4">
              <div className="text-3xl font-mono font-bold text-white mb-1">{stats.activeAlerts}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Alerts</div>
            </div>
            <div className="bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded-xl p-4">
              <div className="text-3xl font-mono font-bold text-[var(--color-safe)] mb-1">{stats.participatingInstitutions.toLocaleString()}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Institutions</div>
            </div>
          </div>

          <div className="space-y-3">
            <Link to="/institution" className="w-full px-6 py-3 bg-white hover:bg-gray-100 text-black rounded-lg font-medium transition-colors flex items-center justify-between group">
              Register Institution 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/map" className="w-full px-6 py-3 bg-[var(--color-bg-dark)] hover:bg-[var(--color-panel-hover)] border border-[var(--color-panel-border)] text-white rounded-lg font-medium transition-colors flex items-center justify-between group">
              Open Full Map 
              <MapIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--color-panel-border)]">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <Shield className="w-5 h-5 text-[var(--color-safe)]" />
            <span>Secured by NDMA protocols</span>
          </div>
        </div>
      </div>

      {/* Right Panel: Map */}
      <div className="w-full lg:w-2/3 bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-2xl overflow-hidden relative">
        <Map
          viewport={{
            center: [78.9629, 20.5937],
            zoom: 4,
          }}
          theme="dark"
        >
          {disasters.map((disaster) => (
            <MapMarker
              key={disaster.disaster_id}
              longitude={disaster.lng}
              latitude={disaster.lat}
            >
              <MarkerContent>
                <div className="relative group cursor-pointer">
                  <div className={`w-4 h-4 rounded-full animate-ping absolute opacity-50 ${
                    disaster.severity === 'CRITICAL' ? 'bg-[var(--color-critical)]' :
                    disaster.severity === 'WARNING' ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-advisory)]'
                  }`}></div>
                  <div className={`w-4 h-4 rounded-full border-2 border-white relative z-10 ${
                    disaster.severity === 'CRITICAL' ? 'bg-[var(--color-critical)]' :
                    disaster.severity === 'WARNING' ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-advisory)]'
                  }`}></div>
                </div>
              </MarkerContent>
              <MarkerPopup>
                <div className="p-2 min-w-[150px]">
                  <div className={`text-xs font-mono mb-1 ${
                    disaster.severity === 'CRITICAL' ? 'text-[var(--color-critical)]' :
                    disaster.severity === 'WARNING' ? 'text-[var(--color-warning)]' : 'text-[var(--color-advisory)]'
                  }`}>{disaster.severity}</div>
                  <div className="font-bold text-sm text-black">{disaster.type}</div>
                  <div className="text-xs text-gray-600">{disaster.location}</div>
                </div>
              </MarkerPopup>
            </MapMarker>
          ))}
          <MapControls position="bottom-right" />
        </Map>
      </div>
    </div>
  );
}
