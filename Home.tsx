import { ArrowRight, Activity, Shield, Users, Radio, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchStats } from '../api';

export function Home() {
  const [stats, setStats] = useState({ activeAlerts: 0, activeDisasters: 0, participatingInstitutions: 0 });

  useEffect(() => {
    fetchStats().then(setStats);
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-panel)] to-[var(--color-bg-dark)] border border-[var(--color-panel-border)] p-8 md:p-12">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-[var(--color-secondary)] opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-critical)]/10 border border-[var(--color-critical)]/20 text-[var(--color-critical)] text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--color-critical)] animate-pulse"></span>
            LIVE: CYCLONE WARNING IN BAY OF BENGAL
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-4">
            Digital Disaster Preparedness & Response Ecosystem
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl">
            Empowering schools and colleges across India with real-time disaster intelligence, automated alerts, and comprehensive preparedness training.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/institution" className="px-6 py-3 bg-[var(--color-secondary)] hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
              Register Institution <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/map" className="px-6 py-3 bg-[var(--color-panel-hover)] hover:bg-[var(--color-panel-border)] border border-[var(--color-panel-border)] text-white rounded-lg font-medium transition-colors flex items-center gap-2">
              View Live Map <Activity className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Active Alerts Today</h3>
            <Radio className="w-5 h-5 text-[var(--color-warning)]" />
          </div>
          <div className="text-4xl font-mono font-bold text-white">{stats.activeAlerts}</div>
          <div className="mt-2 text-sm text-[var(--color-warning)] flex items-center gap-1">
            <span className="font-mono">+12%</span> vs yesterday
          </div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Active Disaster Zones</h3>
            <Activity className="w-5 h-5 text-[var(--color-critical)]" />
          </div>
          <div className="text-4xl font-mono font-bold text-white">{stats.activeDisasters}</div>
          <div className="mt-2 text-sm text-gray-400">
            High severity regions
          </div>
        </div>
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Participating Institutions</h3>
            <Users className="w-5 h-5 text-[var(--color-safe)]" />
          </div>
          <div className="text-4xl font-mono font-bold text-white">{stats.participatingInstitutions.toLocaleString()}</div>
          <div className="mt-2 text-sm text-[var(--color-safe)] flex items-center gap-1">
            <span className="font-mono">+150</span> this week
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Real-time Alerts', desc: 'Instant notifications from NDMA and IMD.', icon: Radio, color: 'text-[var(--color-secondary)]' },
          { title: 'Disaster Education', desc: 'Interactive training modules and drills.', icon: Shield, color: 'text-[var(--color-safe)]' },
          { title: 'Institution Monitoring', desc: 'Track preparedness scores and compliance.', icon: Building2, color: 'text-[var(--color-accent)]' },
          { title: 'Live Intelligence', desc: 'Data-rich dashboards for fast decision making.', icon: Activity, color: 'text-[var(--color-warning)]' },
        ].map((feature, i) => (
          <div key={i} className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-6 hover:border-[var(--color-secondary)]/50 transition-colors cursor-pointer group">
            <div className={`w-12 h-12 rounded-lg bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-lg font-heading font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
