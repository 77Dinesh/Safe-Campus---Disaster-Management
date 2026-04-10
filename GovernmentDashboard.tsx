import { Landmark, Map, ShieldAlert, Users, Activity, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchStats } from '../api';

interface Stats {
  activeAlerts: number;
  disasterZones: number;
  institutions: number;
}

export function GovernmentDashboard() {
  const [stats, setStats] = useState<Stats>({ activeAlerts: 0, disasterZones: 0, institutions: 0 });

  useEffect(() => {
    fetchStats().then(setStats);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Landmark className="text-[var(--color-secondary)]" /> NDMA Command Center
          </h1>
          <p className="text-sm text-gray-400 font-mono mt-1">NATIONAL_DISASTER_MANAGEMENT_AUTHORITY</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[var(--color-critical)] hover:bg-red-600 text-white rounded-lg font-medium transition-colors text-sm flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" /> Broadcast Alert
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">NATIONAL_READINESS</div>
          <div className="text-3xl font-mono font-bold text-[var(--color-safe)]">84%</div>
          <div className="mt-2 text-xs text-[var(--color-safe)] flex items-center gap-1"><TrendingUp className="w-3 h-3"/> +2.4% this month</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">REGISTERED_INSTITUTIONS</div>
          <div className="text-3xl font-mono font-bold text-white">{stats.institutions.toLocaleString()}</div>
          <div className="mt-2 text-xs text-gray-400">Across 28 states</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">ACTIVE_CRISES</div>
          <div className="text-3xl font-mono font-bold text-[var(--color-critical)]">{stats.activeAlerts.toString().padStart(2, '0')}</div>
          <div className="mt-2 text-xs text-gray-400">Requiring immediate attention</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">RESOURCES_DEPLOYED</div>
          <div className="text-3xl font-mono font-bold text-[var(--color-secondary)]">124</div>
          <div className="mt-2 text-xs text-gray-400">NDRF Teams Active</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5">
          <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <Map className="w-5 h-5 text-[var(--color-secondary)]" /> Regional Compliance Heatmap
          </h3>
          <div className="h-80 bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded-lg relative overflow-hidden flex items-center justify-center">
            {/* Placeholder for India Map Heatmap */}
            <div className="text-center text-gray-500 font-mono text-sm">
              <Map className="w-12 h-12 mx-auto mb-2 opacity-20" />
              [GEO_SPATIAL_HEATMAP_RENDER_AREA]
            </div>
          </div>
        </div>

        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5 flex flex-col">
          <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[var(--color-accent)]" /> State Readiness Ranking
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3">
            {[
              { state: 'Kerala', score: 96, color: 'var(--color-safe)' },
              { state: 'Odisha', score: 94, color: 'var(--color-safe)' },
              { state: 'Gujarat', score: 88, color: 'var(--color-safe)' },
              { state: 'Maharashtra', score: 82, color: 'var(--color-warning)' },
              { state: 'Assam', score: 76, color: 'var(--color-warning)' },
              { state: 'Bihar', score: 65, color: 'var(--color-critical)' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 text-xs font-mono text-gray-500 text-right">{i + 1}.</div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span>{item.state}</span>
                    <span className="font-mono">{item.score}%</span>
                  </div>
                  <div className="h-1.5 bg-[var(--color-bg-dark)] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.score}%`, backgroundColor: item.color }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
