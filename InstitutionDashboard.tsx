import { Building2, CheckCircle2, AlertTriangle, Users, Calendar, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import { fetchAlerts, socket } from '../api';

const drillData = [
  { name: 'Jan', compliance: 85 },
  { name: 'Feb', compliance: 90 },
  { name: 'Mar', compliance: 95 },
  { name: 'Apr', compliance: 88 },
  { name: 'May', compliance: 92 },
  { name: 'Jun', compliance: 98 },
];

interface Alert {
  alert_id: number;
  disaster_id: number;
  severity: string;
  message: string;
  region: string;
  timestamp: string;
}

export function InstitutionDashboard() {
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Building2 className="text-[var(--color-secondary)]" /> Delhi Public School
          </h1>
          <p className="text-sm text-gray-400 font-mono mt-1">ID: INST-DL-4592 | Sector 12, RK Puram</p>
        </div>
        <button className="px-4 py-2 bg-[var(--color-secondary)] hover:bg-blue-600 text-white rounded-lg font-medium transition-colors text-sm">
          Schedule Drill
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">PREPAREDNESS_SCORE</div>
          <div className="text-3xl font-mono font-bold text-[var(--color-safe)]">92/100</div>
          <div className="mt-2 text-xs text-gray-400">Top 10% in region</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">TRAINED_STUDENTS</div>
          <div className="text-3xl font-mono font-bold text-white">2,450</div>
          <div className="mt-2 text-xs text-[var(--color-safe)]">85% of total capacity</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">LAST_DRILL</div>
          <div className="text-3xl font-mono font-bold text-white">12 Days</div>
          <div className="mt-2 text-xs text-gray-400">Earthquake Evacuation</div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4">
          <div className="text-xs text-gray-400 font-mono mb-1">ACTIVE_ALERTS</div>
          <div className="text-3xl font-mono font-bold text-[var(--color-warning)]">{alerts.length.toString().padStart(2, '0')}</div>
          <div className="mt-2 text-xs text-gray-400">National & Regional</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5">
          <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[var(--color-secondary)]" /> Drill Compliance History
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={drillData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-panel-border)" vertical={false} />
                <XAxis dataKey="name" stroke="gray" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="gray" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'var(--color-panel-hover)' }}
                  contentStyle={{ backgroundColor: 'var(--color-panel)', borderColor: 'var(--color-panel-border)', borderRadius: '8px' }}
                />
                <Bar dataKey="compliance" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5">
          <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[var(--color-accent)]" /> Upcoming Schedule
          </h3>
          <div className="space-y-4">
            {[
              { title: 'Fire Safety Drill', date: 'Oct 15, 2026', time: '10:00 AM', type: 'Mandatory' },
              { title: 'First Aid Training', date: 'Oct 22, 2026', time: '02:00 PM', type: 'Staff Only' },
              { title: 'Earthquake Evacuation', date: 'Nov 05, 2026', time: '11:30 AM', type: 'Mandatory' },
            ].map((event, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-[var(--color-panel)] border border-[var(--color-panel-border)] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] text-[var(--color-secondary)] font-mono uppercase">{event.date.split(' ')[0]}</span>
                    <span className="text-lg font-bold leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <div className="text-xs text-gray-400 font-mono mt-1">{event.time}</div>
                  </div>
                </div>
                <span className={`text-[10px] font-mono px-2 py-1 rounded ${event.type === 'Mandatory' ? 'bg-[var(--color-critical)]/20 text-[var(--color-critical)]' : 'bg-[var(--color-safe)]/20 text-[var(--color-safe)]'}`}>
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
