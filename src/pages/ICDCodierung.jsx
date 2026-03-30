import React, { useState } from 'react'
import {
  Search, Code2, Plus, Copy, Check,
  ChevronRight, BookOpen, Tag, Filter
} from 'lucide-react'

const icdCodes = [
  { code: 'R52.1', label: 'Chronischer unbeeinflussbarer Schmerz', category: 'Schmerz', freq: 42 },
  { code: 'R52.2', label: 'Sonstiger chronischer Schmerz',         category: 'Schmerz', freq: 38 },
  { code: 'G62.9', label: 'Polyneuropathie, nicht näher bezeichnet', category: 'Neurologie', freq: 28 },
  { code: 'M54.5', label: 'Kreuzschmerz',                          category: 'Bewegungsapparat', freq: 35 },
  { code: 'G43.9', label: 'Migräne, nicht näher bezeichnet',        category: 'Neurologie', freq: 15 },
  { code: 'M79.7', label: 'Fibromyalgie',                          category: 'Bewegungsapparat', freq: 12 },
  { code: 'G90.5', label: 'Komplexes regionales Schmerzsyndrom I',  category: 'Neurologie', freq: 8 },
  { code: 'G53.0', label: 'Postzoster-Neuralgie',                  category: 'Neurologie', freq: 6 },
  { code: 'F45.41',label: 'Chronische Schmerzstörung mit somatischen und psychischen Faktoren', category: 'Psychosomatik', freq: 22 },
  { code: 'M54.4', label: 'Lumboischialgie',                       category: 'Bewegungsapparat', freq: 18 },
]

const opsCodes = [
  { code: '8-918', label: 'Multimodale Schmerztherapie',            category: 'Therapie', freq: 40 },
  { code: '8-914', label: 'Injektion eines Medikamentes an Nervenwurzeln', category: 'Intervention', freq: 25 },
  { code: '8-020', label: 'Therapeutische Injektion',               category: 'Intervention', freq: 30 },
  { code: '8-560', label: 'Lichttherapie',                         category: 'Physikalisch', freq: 10 },
  { code: '9-401', label: 'Psychosomatische und psychotherapeutische Diagnostik', category: 'Psychologie', freq: 18 },
  { code: '9-402', label: 'Psychosomatische Therapie',             category: 'Psychologie', freq: 16 },
]

function getCategoryColor(cat) {
  switch (cat) {
    case 'Schmerz':           return 'badge-red'
    case 'Neurologie':        return 'badge-violet'
    case 'Bewegungsapparat':  return 'badge-blue'
    case 'Psychosomatik':     return 'badge-amber'
    case 'Therapie':          return 'badge-green'
    case 'Intervention':      return 'badge-amber'
    case 'Physikalisch':      return 'badge-blue'
    case 'Psychologie':       return 'badge-violet'
    default:                  return 'badge-blue'
  }
}

export default function ICDCodierung() {
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('icd')
  const [copied, setCopied] = useState(null)

  const codes = tab === 'icd' ? icdCodes : opsCodes
  const filtered = codes.filter(c =>
    c.code.toLowerCase().includes(search.toLowerCase()) ||
    c.label.toLowerCase().includes(search.toLowerCase())
  )

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">ICD / OPS Codierung</h2>
          <p className="text-sm text-text-muted mt-1">Diagnose- und Prozedurenschlüssel</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]">
          <BookOpen className="w-4 h-4" />
          Katalog durchsuchen
        </button>
      </div>

      {/* Tabs */}
      <div className="glass-card p-1.5 inline-flex gap-1">
        {[
          { key: 'icd', label: 'ICD-10-GM', count: icdCodes.length },
          { key: 'ops', label: 'OPS', count: opsCodes.length },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setSearch('') }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              tab === t.key
                ? 'bg-primary text-white shadow-md shadow-blue-500/20'
                : 'text-text-muted hover:text-text-primary hover:bg-surface-hover'
            }`}
          >
            {t.label} <span className="ml-1 opacity-70">({t.count})</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="glass-card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder={`${tab === 'icd' ? 'ICD-Code' : 'OPS-Code'} oder Bezeichnung suchen…`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 h-10 text-sm rounded-xl border border-border bg-surface-alt placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Code list */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-3 border-b border-border-light bg-surface-alt/50 flex items-center justify-between">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            {filtered.length} {tab === 'icd' ? 'Diagnosen' : 'Prozeduren'}
          </span>
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Häufigkeit</span>
        </div>
        <div className="divide-y divide-border-light">
          {filtered.map((c) => (
            <div key={c.code} className="px-6 py-3.5 flex items-center gap-4 hover:bg-surface-hover/50 transition-colors cursor-pointer group">
              <div className="w-16 text-sm font-mono font-bold text-primary">{c.code}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors truncate">{c.label}</div>
                <span className={`badge ${getCategoryColor(c.category)} mt-1`}>{c.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-surface-alt rounded-full overflow-hidden hidden md:block">
                  <div
                    className="h-full rounded-full bg-primary/40"
                    style={{ width: `${(c.freq / 42) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-text-muted w-8 text-right">{c.freq}</span>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); handleCopy(c.code) }}
                className="p-1.5 rounded-lg hover:bg-surface-hover transition-colors"
                title="Code kopieren"
              >
                {copied === c.code
                  ? <Check className="w-4 h-4 text-emerald-500" />
                  : <Copy className="w-4 h-4 text-text-muted" />
                }
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
