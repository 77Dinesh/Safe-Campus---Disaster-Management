import { BookOpen, CheckCircle, PlayCircle, FileText, Award } from 'lucide-react';

export function EducationPortal() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-heading font-bold flex items-center gap-2">
            <BookOpen className="text-[var(--color-safe)]" /> Disaster Education Portal
          </h1>
          <p className="text-sm text-gray-400 font-mono mt-1">TRAINING_AND_PREPAREDNESS_MODULES</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-gray-400 font-mono">COMPLETION_RATE</div>
            <div className="text-lg font-bold text-[var(--color-safe)]">85%</div>
          </div>
          <Award className="w-8 h-8 text-[var(--color-safe)]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-lg font-heading font-semibold">Active Modules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Earthquake Survival Basics', type: 'Video', duration: '15 mins', status: 'Completed', color: 'var(--color-safe)' },
              { title: 'Fire Evacuation Protocols', type: 'Interactive', duration: '30 mins', status: 'In Progress', color: 'var(--color-warning)' },
              { title: 'First Aid: CPR & Bleeding', type: 'Video', duration: '45 mins', status: 'Not Started', color: 'var(--color-panel-border)' },
              { title: 'Flood Preparedness', type: 'Document', duration: '20 mins', status: 'Not Started', color: 'var(--color-panel-border)' },
            ].map((module, i) => (
              <div key={i} className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-4 hover:border-[var(--color-secondary)] transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-lg bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {module.type === 'Video' ? <PlayCircle className="w-5 h-5 text-[var(--color-secondary)]" /> :
                     module.type === 'Document' ? <FileText className="w-5 h-5 text-[var(--color-accent)]" /> :
                     <BookOpen className="w-5 h-5 text-[var(--color-safe)]" />}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] text-gray-400">
                    {module.duration}
                  </span>
                </div>
                <h3 className="font-medium text-sm mb-2">{module.title}</h3>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: module.color }}></div>
                  <span className="text-gray-400">{module.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-heading font-semibold">Preparedness Checklists</h2>
          <div className="bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl p-5">
            <h3 className="font-medium mb-4 text-sm text-[var(--color-secondary)]">Institution Audit Checklist</h3>
            <div className="space-y-3">
              {[
                { task: 'Emergency Exits Clear', done: true },
                { task: 'Fire Extinguishers Inspected', done: true },
                { task: 'First Aid Kits Stocked', done: false },
                { task: 'Alarm Systems Tested', done: true },
                { task: 'Evacuation Map Posted', done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <button className={`mt-0.5 shrink-0 ${item.done ? 'text-[var(--color-safe)]' : 'text-gray-500 hover:text-gray-400'}`}>
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <span className={`text-sm ${item.done ? 'text-gray-400 line-through' : 'text-gray-200'}`}>{item.task}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] hover:bg-[var(--color-panel-hover)] rounded-lg text-sm font-medium transition-colors">
              View All Checklists
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
