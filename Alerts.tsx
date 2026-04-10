import { AlertTriangle, Clock, MapPin, ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchAlerts, socket } from '../api';

interface Alert {
  alert_id: number;
  disaster_id: number;
  severity: string;
  message: string;
  region: string;
  timestamp: string;
}

export function Alerts() {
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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'var(--color-critical)';
      case 'WARNING': return 'var(--color-warning)';
      case 'ADVISORY': return 'var(--color-advisory)';
      default: return 'var(--color-safe)';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
          <AlertTriangle className="text-[var(--color-warning)]" /> Disaster Alerts
        </h1>
        <div className="flex gap-2">
          <select className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-secondary)]">
            <option>All Regions</option>
            <option>North India</option>
            <option>South India</option>
            <option>East India</option>
            <option>West India</option>
          </select>
          <select className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-secondary)]">
            <option>All Severities</option>
            <option>Critical</option>
            <option>Warning</option>
            <option>Advisory</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {alerts.map((alert) => (
            <div key={alert.alert_id} className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5 hover:border-gray-600 transition-colors relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: getSeverityColor(alert.severity) }}></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-mono px-2 py-1 rounded font-bold" style={{ backgroundColor: `${getSeverityColor(alert.severity)}20`, color: getSeverityColor(alert.severity) }}>
                      {alert.severity}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" /> {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{alert.message}</h3>
                  <div className="text-sm text-gray-400 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {alert.region}
                  </div>
                </div>
                <div className="bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded-lg p-3 md:w-48 shrink-0">
                  <div className="text-xs text-gray-500 mb-1 font-mono">RECOMMENDED ACTION</div>
                  <div className="text-sm font-medium text-white">Follow local authorities</div>
                </div>
              </div>
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="text-center py-12 text-gray-500">No active alerts.</div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5">
            <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[var(--color-secondary)]" /> Regional Status
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Odisha', status: 'CRITICAL', color: 'var(--color-critical)' },
                { name: 'Assam', status: 'WARNING', color: 'var(--color-warning)' },
                { name: 'Rajasthan', status: 'ADVISORY', color: 'var(--color-advisory)' },
                { name: 'Kerala', status: 'SAFE', color: 'var(--color-safe)' },
                { name: 'Gujarat', status: 'SAFE', color: 'var(--color-safe)' },
              ].map((region) => (
                <div key={region.name} className="flex items-center justify-between p-2 rounded bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)]">
                  <span className="text-sm font-medium">{region.name}</span>
                  <span className="text-[10px] font-mono px-2 py-1 rounded" style={{ backgroundColor: `${region.color}20`, color: region.color }}>
                    {region.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
