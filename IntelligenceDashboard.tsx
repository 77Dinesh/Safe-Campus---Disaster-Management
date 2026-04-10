import { Activity, AlertTriangle, Globe, Radio, TrendingUp, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import { fetchAlerts, socket } from '../api';

const data = [
  { time: '00:00', events: 12 },
  { time: '04:00', events: 19 },
  { time: '08:00', events: 45 },
  { time: '12:00', events: 32 },
  { time: '16:00', events: 89 },
  { time: '20:00', events: 150 },
  { time: '24:00', events: 142 },
];

interface Alert {
  alert_id: number;
  disaster_id: number;
  severity: string;
  message: string;
  region: string;
  timestamp: string;
}

export function IntelligenceDashboard() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    fetchAlerts().then(setAlerts);

    socket.on('new_alert', (alert: Alert) => {
      setAlerts(prev => [alert, ...prev]);
    });

    return () => {
      socket.off('new_alert');
    };
  }, []);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400 font-mono mb-1">GLOBAL_TENSION_INDEX</div>
            <div className="text-2xl font-mono font-bold text-[var(--color-warning)]">74.2</div>
          </div>
          <TrendingUp className="w-8 h-8 text-[var(--color-warning)] opacity-50" />
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400 font-mono mb-1">ACTIVE_THREATS</div>
            <div className="text-2xl font-mono font-bold text-[var(--color-critical)]">{alerts.length}</div>
          </div>
          <AlertTriangle className="w-8 h-8 text-[var(--color-critical)] opacity-50" />
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400 font-mono mb-1">AFFECTED_POPULATION</div>
            <div className="text-2xl font-mono font-bold text-[var(--color-secondary)]">2.4M</div>
          </div>
          <Users className="w-8 h-8 text-[var(--color-secondary)] opacity-50" />
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400 font-mono mb-1">SYSTEM_READINESS</div>
            <div className="text-2xl font-mono font-bold text-[var(--color-safe)]">98%</div>
          </div>
          <Activity className="w-8 h-8 text-[var(--color-safe)] opacity-50" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Center Map/Chart Area */}
        <div className="lg:col-span-2 flex flex-col gap-6 min-h-0">
          <div className="flex-1 bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl overflow-hidden relative flex flex-col">
            <div className="p-4 border-b border-[var(--color-panel-border)] flex justify-between items-center bg-[var(--color-panel)] z-10">
              <h2 className="font-heading font-semibold flex items-center gap-2">
                <Globe className="w-4 h-4 text-[var(--color-secondary)]" /> Live Threat Map
              </h2>
              <div className="flex gap-2">
                <span className="px-2 py-1 text-[10px] font-mono bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded text-gray-400">RADAR: ON</span>
                <span className="px-2 py-1 text-[10px] font-mono bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded text-gray-400">SATELLITE: SYNCED</span>
              </div>
            </div>
            <div className="flex-1 bg-[#02060D] relative">
              {/* Placeholder for actual map */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, var(--color-secondary) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              {/* Simulated Map Markers */}
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-[var(--color-critical)] rounded-full animate-ping"></div>
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-[var(--color-critical)] rounded-full border-2 border-white"></div>
              
              <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-[var(--color-warning)] rounded-full animate-ping"></div>
              <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-[var(--color-warning)] rounded-full border-2 border-white"></div>
            </div>
          </div>

          {/* Event Timeline Chart */}
          <div className="h-48 bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 flex flex-col shrink-0">
            <h3 className="text-xs font-mono text-gray-400 mb-4">EVENT_FREQUENCY_24H</h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-panel-border)" vertical={false} />
                  <XAxis dataKey="time" stroke="gray" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="gray" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-panel)', borderColor: 'var(--color-panel-border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--color-secondary)' }}
                  />
                  <Area type="monotone" dataKey="events" stroke="var(--color-secondary)" fillOpacity={1} fill="url(#colorEvents)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Feed Panel */}
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl flex flex-col min-h-0">
          <div className="p-4 border-b border-[var(--color-panel-border)] flex justify-between items-center shrink-0">
            <h2 className="font-heading font-semibold flex items-center gap-2">
              <Radio className="w-4 h-4 text-[var(--color-accent)]" /> Live Intel Feed
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {alerts.map((feed) => (
              <div key={feed.alert_id} className="border-b border-[var(--color-panel-border)] pb-3 last:border-0">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    feed.severity === 'CRITICAL' ? 'bg-[var(--color-critical)]/20 text-[var(--color-critical)]' :
                    feed.severity === 'WARNING' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
                    'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'
                  }`}>
                    {feed.severity}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">{new Date(feed.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-sm text-gray-300 mb-1">{feed.message}</p>
                <div className="text-xs text-gray-500 font-mono">LOC: {feed.region}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
