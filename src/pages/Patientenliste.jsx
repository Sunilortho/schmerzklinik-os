import React, { useState } from 'react'
import {
  Search, Filter, Plus, ChevronRight,
  Bed, User, Clock, MoreVertical,
  ArrowUpDown, Download
} from 'lucide-react'

const patients = [
  { id: 1,  name: 'Müller, Hans',       dob: '14.03.1958', type: 'stationär', diagnosis: 'Chronisches Schmerzsyndrom',   pain: 6, room: '201', since: '25.03.2026', status: 'aktiv' },
  { id: 2,  name: 'Schmidt, Maria',     dob: '22.07.1972', type: 'ambulant',   diagnosis: 'Lumbalgie',                    pain: 3, room: '–',   since: '28.03.2026', status: 'aktiv' },
  { id: 3,  name: 'Weber, Thomas',      dob: '05.11.1965', type: 'stationär', diagnosis: 'CRPS Typ I',                   pain: 7, room: '304', since: '20.03.2026', status: 'aktiv' },
  { id: 4,  name: 'Fischer, Anna',      dob: '18.09.1980', type: 'ambulant',   diagnosis: 'Migräne chronisch',            pain: 4, room: '–',   since: '29.03.2026', status: 'aktiv' },
  { id: 5,  name: 'Wagner, Karl',       dob: '30.01.1955', type: 'stationär', diagnosis: 'Postzoster-Neuralgie',          pain: 5, room: '108', since: '22.03.2026', status: 'aktiv' },
  { id: 6,  name: 'Becker, Ursula',     dob: '11.06.1948', type: 'stationär', diagnosis: 'Polyneuropathie',               pain: 8, room: '215', since: '18.03.2026', status: 'kritisch' },
  { id: 7,  name: 'Hoffmann, Peter',    dob: '03.04.1970', type: 'ambulant',   diagnosis: 'Fibromyalgie',                 pain: 5, room: '–',   since: '15.03.2026', status: 'aktiv' },
  { id: 8,  name: 'Koch, Elisabeth',    dob: '29.12.1963', type: 'stationär', diagnosis: 'Phantomschmerz',                pain: 6, room: '112', since: '10.03.2026', status: 'aktiv' },
]

function getPainColor(pain) {
  if (pain <= 3) return 'text-emerald-600 bg-emerald-50'
  if (pain <= 5) return 'text-amber-600 bg-amber-50'
  if (pain <= 7) return 'text-orange-600 bg-orange-50'
  return 'text-red-600 bg-red-50'
}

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
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Patientenliste</h2>
          <p className="text-sm text-text-muted mt-1">{filtered.length} Patienten insgesamt</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-text-primary bg-surface border border-border hover:bg-surface-hover transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all">
            <Plus className="w-4 h-4" />
            Neuer Patient
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Name oder Diagnose suchen…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 h-10 text-sm rounded-xl border border-border bg-surface-alt
                       placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          {['alle', 'stationär', 'ambulant'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                filterType === t
                  ? 'bg-primary text-white shadow-md shadow-blue-500/20'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-hover'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-alt/80">
                <th className="px-6 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Patient</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider hidden md:table-cell">Diagnose</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Typ</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-center">NRS</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider hidden lg:table-cell">Aufnahme</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-surface-hover/50 transition-colors cursor-pointer group">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary-dark">
                          {p.name.split(',')[0][0]}{p.name.split(' ')[1]?.[0] || ''}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{p.name}</div>
                        <div className="text-xs text-text-muted">*{p.dob} {p.room !== '–' ? `· Zi. ${p.room}` : ''}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-sm text-text-secondary hidden md:table-cell">{p.diagnosis}</td>
                  <td className="px-6 py-3.5">
                    <span className={`badge ${p.type === 'stationär' ? 'badge-blue' : 'badge-violet'}`}>{p.type}</span>
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    <span className={`inline-flex w-9 h-9 rounded-xl items-center justify-center text-sm font-bold ${getPainColor(p.pain)}`}>
                      {p.pain}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-text-muted hidden lg:table-cell">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{p.since}</span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors">
                      <MoreVertical className="w-4 h-4 text-text-muted" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
