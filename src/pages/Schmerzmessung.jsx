import React from 'react'
import {
  TrendingUp, TrendingDown, Clock, User,
  Plus, ChevronRight, Activity, Minus
} from 'lucide-react'

const measurements = [
  { id: 1, patient: 'Müller, Hans',   date: '30.03.2026', time: '08:00', nrs: 5, prev: 6, location: 'LWS / Beine',     type: 'Ruhe' },
  { id: 2, patient: 'Becker, Ursula', date: '30.03.2026', time: '08:15', nrs: 7, prev: 8, location: 'Füße bilateral',   type: 'Ruhe' },
  { id: 3, patient: 'Weber, Thomas',  date: '30.03.2026', time: '08:30', nrs: 6, prev: 7, location: 'Rechter Arm',      type: 'Belastung' },
  { id: 4, patient: 'Wagner, Karl',   date: '30.03.2026', time: '09:00', nrs: 4, prev: 5, location: 'Thorakal Th6-10',  type: 'Ruhe' },
  { id: 5, patient: 'Fischer, Anna',  date: '29.03.2026', time: '14:00', nrs: 3, prev: 4, location: 'Kopf frontal',     type: 'Ruhe' },
  { id: 6, patient: 'Schmidt, Maria', date: '29.03.2026', time: '10:00', nrs: 8, prev: 3, location: 'Kopf holokraniell', type: 'Attacke' },
  { id: 7, patient: 'Koch, Elisabeth',date: '29.03.2026', time: '11:30', nrs: 5, prev: 6, location: 'Linkes Bein distal',type: 'Belastung' },
  { id: 8, patient: 'Hoffmann, Peter',date: '28.03.2026', time: '16:00', nrs: 4, prev: 5, location: 'Ganzkörper',       type: 'Ruhe' },
]

function getPainBg(nrs) {
  if (nrs <= 3)  return 'bg-emerald-500'
  if (nrs <= 5)  return 'bg-amber-500'
  if (nrs <= 7)  return 'bg-orange-500'
  return 'bg-red-500'
}
function getPainColor(nrs) {
  if (nrs <= 3)  return 'text-emerald-600 bg-emerald-50'
  if (nrs <= 5)  return 'text-amber-600 bg-amber-50'
  if (nrs <= 7)  return 'text-orange-600 bg-orange-50'
  return 'text-red-600 bg-red-50'
}

export default function Schmerzmessung() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Schmerzmessung</h2>
          <p className="text-sm text-text-muted mt-1">NRS-Schmerzskala Übersicht & Dokumentation</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]">
          <Plus className="w-4 h-4" />
          Neue Messung
        </button>
      </div>

      {/* NRS Scale Visual */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-bold text-text-primary mb-4">NRS-Verteilung aktuell</h3>
        <div className="flex items-end gap-2 h-32">
          {Array.from({ length: 11 }, (_, i) => {
            const count = measurements.filter(m => m.nrs === i).length
            const height = count > 0 ? Math.max(20, (count / measurements.length) * 100) : 4
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-semibold text-text-muted">{count || ''}</span>
                <div
                  className={`w-full rounded-t-lg transition-all ${getPainBg(i)} opacity-80`}
                  style={{ height: `${height}%`, minHeight: '4px' }}
                />
                <span className="text-xs font-semibold text-text-secondary">{i}</span>
              </div>
            )
          })}
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
          <span>Kein Schmerz</span>
          <span>Stärkster vorstellbarer Schmerz</span>
        </div>
      </div>

      {/* Measurement Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border-light">
          <h3 className="text-base font-bold text-text-primary">Aktuelle Messungen</h3>
        </div>
        <div className="divide-y divide-border-light">
          {measurements.map((m) => {
            const diff = m.nrs - m.prev
            return (
              <div key={m.id} className="px-6 py-3.5 flex items-center gap-4 hover:bg-surface-hover/50 transition-colors cursor-pointer group">
                {/* Pain Score */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-extrabold ${getPainColor(m.nrs)}`}>
                  {m.nrs}
                </div>

                {/* Patient info */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{m.patient}</div>
                  <div className="text-xs text-text-muted mt-0.5 flex items-center gap-2">
                    <span>{m.location}</span>
                    <span className="text-text-muted/40">·</span>
                    <span className={`badge ${m.type === 'Ruhe' ? 'badge-blue' : m.type === 'Belastung' ? 'badge-amber' : 'badge-red'}`}>
                      {m.type}
                    </span>
                  </div>
                </div>

                {/* Trend */}
                <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
                  diff < 0 ? 'text-emerald-700 bg-emerald-50' :
                  diff > 0 ? 'text-red-700 bg-red-50' :
                  'text-slate-500 bg-slate-50'
                }`}>
                  {diff < 0 ? <TrendingDown className="w-3.5 h-3.5" /> :
                   diff > 0 ? <TrendingUp className="w-3.5 h-3.5" /> :
                   <Minus className="w-3.5 h-3.5" />}
                  {diff > 0 ? `+${diff}` : diff === 0 ? '0' : diff}
                </div>

                {/* Time */}
                <div className="hidden md:flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="w-3 h-3" />
                  {m.date} · {m.time}
                </div>

                <ChevronRight className="w-4 h-4 text-text-muted/40 group-hover:text-primary transition-colors" />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
