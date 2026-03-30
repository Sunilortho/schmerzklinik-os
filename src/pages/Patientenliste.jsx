import React, { useState } from 'react'
import {
  Search, Filter, Plus, ChevronRight,
  Bed, User, Clock, MoreVertical,
  ArrowUpDown, Download
} from 'lucide-react'

/* ── Mock Data ── */
const patients = [
  { id: 1, name: 'singh, sunil',       dob: '12.02.1984', diagnosis: 'chronische Lumbago', type: 'stationär', room: '212', station: '2' },
  { id: 2, name: 'Meier, Klaus',       dob: '14.03.1965', diagnosis: 'Chronisches lumbales Schmerzsyndrom', type: 'stationär', room: '204', station: '2' },
  { id: 3, name: 'Bauer, Wolfgang',    dob: '03.11.1952', diagnosis: 'CRPS Typ I rechte Hand', type: 'entlassen', room: '208', station: '2' },
  { id: 4, name: 'Hoffmann, Hans-Jürgen', dob: '30.05.1970', diagnosis: 'Postherpetische Neuralgie Th5', type: 'ambulant', room: '301', station: '3' },
  { id: 5, name: 'Al-Rashid, Fatima',  dob: '18.09.1985', diagnosis: 'Fibromyalgie-Syndrom', type: 'stationär', room: '105', station: '1' },
  { id: 6, name: 'Schmidt, Petra',     dob: '22.07.1978', diagnosis: 'Chronisches Zervikalsyndrom mit Radikulopathie C6', type: 'stationär', room: '112', station: '1' },
]

export default function Patientenliste() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('alle')

  const filtered = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.diagnosis.toLowerCase().includes(search.toLowerCase())
    const matchesType = filterType === 'alle' || p.type === filterType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Patienten</h2>
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]">
          <Plus className="w-4 h-4" />
          Patient aufnehmen
        </button>
      </div>

      {/* Filters (Base44 Style) */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-primary" />
          <input
            type="text"
            placeholder="Patient suchen…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 h-11 text-sm rounded-xl border border-border bg-surface
                       placeholder:text-text-muted focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
          />
        </div>
        <div className="relative">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="appearance-none pl-4 pr-10 h-11 text-sm font-semibold rounded-xl border border-border bg-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
          >
            <option value="alle">Alle Status</option>
            <option value="stationär">Stationär</option>
            <option value="ambulant">Ambulant</option>
            <option value="entlassen">Entlassen</option>
          </select>
          <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none rotate-90" />
        </div>
      </div>

      {/* Card-based List */}
      <div className="space-y-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="glass-card px-6 py-4 flex flex-col md:flex-row items-start md:items-center gap-4 group hover:border-primary/40"
          >
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-surface-alt border border-border flex items-center justify-center text-xs font-bold text-text-muted flex-shrink-0 group-hover:bg-primary-light group-hover:text-primary-dark transition-colors">
              {p.name.split(',')[0][0]}{p.name.split(' ')[1]?.[0] || ''}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">{p.name}</div>
              <div className="text-[11px] text-text-muted mt-0.5">
                {p.dob} · Station {p.station} · Zi. {p.room}
              </div>
            </div>

            {/* Diagnosis (Right side in original) */}
            <div className="flex-shrink-0 text-right hidden lg:block">
              <div className="text-[12px] font-medium text-text-secondary">{p.diagnosis}</div>
            </div>

            {/* Type Badge */}
            <div className="flex-shrink-0 ml-auto md:ml-0">
              <span className={`badge min-w-[70px] justify-center ${
                p.type === 'stationär' ? 'badge-blue' : p.type === 'entlassen' ? 'badge-amber' : 'badge-green'
              }`}>
                {p.type}
              </span>
            </div>
            
            <ChevronRight className="w-5 h-5 text-text-muted/0 group-hover:text-primary group-hover:text-muted/40 transition-all hidden md:block" />
          </div>
        ))}
      </div>
    </div>
  )
}
