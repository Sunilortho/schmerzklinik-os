import React from 'react'
import {
  Activity, Clock, User, Plus,
  ChevronRight, Pill, Stethoscope,
  Brain, HeartPulse, Syringe
} from 'lucide-react'

const entries = [
  {
    id: 1,
    date: '30.03.2026',
    time: '08:15',
    patient: 'Müller, Hans',
    author: 'Dr. Schneider',
    category: 'Visite',
    icon: Stethoscope,
    color: 'text-blue-600 bg-blue-50',
    content: 'NRS 5/10, leichte Besserung unter Pregabalin. Physiotherapie wird gut toleriert. Weiter aktuelle Medikation.',
  },
  {
    id: 2,
    date: '30.03.2026',
    time: '09:30',
    patient: 'Becker, Ursula',
    author: 'Dr. Klein',
    category: 'Medikation',
    icon: Pill,
    color: 'text-emerald-600 bg-emerald-50',
    content: 'Pregabalin-Dosis auf 2x150mg erhöht. Duloxetin 60mg beibehalten. Schmerzprotokoll aktualisiert.',
  },
  {
    id: 3,
    date: '29.03.2026',
    time: '14:00',
    patient: 'Weber, Thomas',
    author: 'Psych. Berger',
    category: 'Psychologie',
    icon: Brain,
    color: 'text-violet-600 bg-violet-50',
    content: 'Schmerzedukation durchgeführt. Kognitiv-verhaltenstherapeutische Strategien besprochen. Patient zeigt gute Compliance.',
  },
  {
    id: 4,
    date: '29.03.2026',
    time: '11:00',
    patient: 'Wagner, Karl',
    author: 'Dr. Schneider',
    category: 'Intervention',
    icon: Syringe,
    color: 'text-amber-600 bg-amber-50',
    content: 'TENS-Behandlung Th6-Th10 bilateral. Gute Akzeptanz, Schmerzreduktion auf NRS 3 während der Sitzung.',
  },
  {
    id: 5,
    date: '29.03.2026',
    time: '10:15',
    patient: 'Fischer, Anna',
    author: 'PT Hoffmann',
    category: 'Physiotherapie',
    icon: HeartPulse,
    color: 'text-rose-600 bg-rose-50',
    content: 'Gangtraining, Kräftigung der Rumpfmuskulatur. Patientin berichtet Besserung der Ausdauer. NRS bei Belastung 5/10.',
  },
  {
    id: 6,
    date: '28.03.2026',
    time: '16:30',
    patient: 'Schmidt, Maria',
    author: 'Dr. Klein',
    category: 'Visite',
    icon: Stethoscope,
    color: 'text-blue-600 bg-blue-50',
    content: 'Migräne-Anfall heute morgen, Sumatriptan 50mg verabreicht mit guter Wirkung. Nächster Termin in 2 Wochen.',
  },
]

export default function Verlaufsdokumentation() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Verlaufsdokumentation</h2>
          <p className="text-sm text-text-muted mt-1">Chronologische Behandlungsverläufe</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]">
          <Plus className="w-4 h-4" />
          Neuer Eintrag
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2">
        {['Alle', 'Visite', 'Medikation', 'Psychologie', 'Intervention', 'Physiotherapie'].map((f, i) => (
          <button
            key={f}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              i === 0
                ? 'bg-primary text-white shadow-md shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary hover:bg-surface-hover bg-surface border border-border'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-1">
        {entries.map((entry, idx) => (
          <div key={entry.id} className="flex gap-4">
            {/* Timeline line */}
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${entry.color}`}>
                <entry.icon className="w-5 h-5" />
              </div>
              {idx < entries.length - 1 && (
                <div className="w-px flex-1 bg-border min-h-[20px]" />
              )}
            </div>

            {/* Content */}
            <div className="glass-card flex-1 p-4 mb-4 hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">{entry.patient}</span>
                  <span className={`badge ${
                    entry.category === 'Visite' ? 'badge-blue' :
                    entry.category === 'Medikation' ? 'badge-green' :
                    entry.category === 'Psychologie' ? 'badge-violet' :
                    entry.category === 'Intervention' ? 'badge-amber' :
                    'badge-red'
                  }`}>{entry.category}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-text-muted/40 group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{entry.content}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-text-muted">
                <span className="flex items-center gap-1"><User className="w-3 h-3" />{entry.author}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{entry.date} · {entry.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
