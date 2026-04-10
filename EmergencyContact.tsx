import { Phone, AlertTriangle, Shield, Ambulance, Flame, ShieldAlert } from 'lucide-react';

export function EmergencyContact() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading font-bold text-[var(--color-critical)] flex items-center justify-center gap-3">
          <AlertTriangle className="w-8 h-8" /> Emergency Contacts
        </h1>
        <p className="text-gray-400 font-mono">NATIONAL_EMERGENCY_RESPONSE_DIRECTORY</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Primary Emergency */}
        <div className="bg-[var(--color-critical)]/10 border border-[var(--color-critical)]/30 rounded-2xl p-6 text-center hover:bg-[var(--color-critical)]/20 transition-colors cursor-pointer">
          <Phone className="w-12 h-12 text-[var(--color-critical)] mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-2">National Emergency</h2>
          <div className="text-5xl font-mono font-bold text-[var(--color-critical)] tracking-widest mb-2">112</div>
          <p className="text-sm text-gray-400">All-in-one emergency helpline</p>
        </div>

        {/* NDRF */}
        <div className="bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 rounded-2xl p-6 text-center hover:bg-[var(--color-warning)]/20 transition-colors cursor-pointer">
          <ShieldAlert className="w-12 h-12 text-[var(--color-warning)] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">NDRF Helpline</h2>
          <div className="text-5xl font-mono font-bold text-[var(--color-warning)] tracking-widest mb-2">1078</div>
          <p className="text-sm text-gray-400">Disaster Management Services</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5 flex items-center gap-4 hover:border-gray-500 transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Police</div>
            <div className="text-2xl font-mono font-bold text-white">100</div>
          </div>
        </div>
        
        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5 flex items-center gap-4 hover:border-gray-500 transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Fire Brigade</div>
            <div className="text-2xl font-mono font-bold text-white">101</div>
          </div>
        </div>

        <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5 flex items-center gap-4 hover:border-gray-500 transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
            <Ambulance className="w-6 h-6 text-green-500" />
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Ambulance</div>
            <div className="text-2xl font-mono font-bold text-white">102</div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-6">
        <h3 className="font-heading font-semibold mb-4 border-b border-[var(--color-panel-border)] pb-2">Local Authorities (Delhi NCR)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-panel-border)]/50">
            <span className="text-sm text-gray-300">State Disaster Management</span>
            <span className="font-mono text-[var(--color-secondary)]">1070</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-panel-border)]/50">
            <span className="text-sm text-gray-300">District Magistrate Office</span>
            <span className="font-mono text-[var(--color-secondary)]">011-2338XXXX</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-panel-border)]/50">
            <span className="text-sm text-gray-300">Chief Medical Officer</span>
            <span className="font-mono text-[var(--color-secondary)]">011-2230XXXX</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[var(--color-panel-border)]/50">
            <span className="text-sm text-gray-300">Municipal Corporation</span>
            <span className="font-mono text-[var(--color-secondary)]">155305</span>
          </div>
        </div>
      </div>
    </div>
  );
}
