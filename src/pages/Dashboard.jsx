import React from 'react'
import {
  Users, FileText, TrendingUp, Activity,
  ArrowUpRight, ArrowDownRight, Clock,
  ChevronRight, Bed, User, AlertCircle,
  Plus, HeartPulse
} from 'lucide-react'

/* ── Helper ── */
function getStatusBadge(status) {
  switch(status) {
    case 'Freigegeben': return 'badge-green'
    case 'Versendet':   return 'badge-blue'
    case 'Entwurf':     return 'badge-amber'
    default:            return 'badge-blue'
  }
}

/* ── Mock Data ── */
const stats = [
  {
    label: 'Stationäre Patienten',
    value: '4',
    change: '+1 heute',
    trend: 'up',
    icon: Users,
    gradient: 'text-blue-600',
    iconBg: 'bg-blue-300/10',
  },
  {
    label: 'Offene Arztbriefe',
    value: '0',
    subvalue: 'Entwürfe',
    change: 'Alle erledigt',
    trend: 'neutral',
    icon: FileText,
    gradient: 'text-amber-600',
    iconBg: 'bg-amber-300/10',
  },
  {
    label: 'Ø Schmerzwert',
    value: '6.1',
    subvalue: 'NRS/VAS',
    change: '-0.4 vs. gestern',
    trend: 'down',
    icon: TrendingUp,
    gradient: 'text-violet-600',
    iconBg: 'bg-violet-300/10',
  },
  {
    label: 'Verlaufseinträge',
    value: '10',
    subvalue: 'Letzte 10',
    change: '+2 neue Einträge',
    trend: 'up',
    icon: Activity,
    gradient: 'text-emerald-600',
    iconBg: 'bg-emerald-300/10',
  },
]

const patients = [
  { id: 1, name: 'singh, sunil',       info: 'chronische Lumbago', type: 'stationär', status: 'active' },
  { id: 2, name: 'Meier, Klaus',       info: 'Chronisches lumbales Schmerzsyndrom', type: 'stationär', status: 'active' },
  { id: 3, name: 'Bauer, Wolfgang',    info: 'CRPS Typ I rechte Hand', type: 'entlassen', status: 'discharged' },
  { id: 4, name: 'Hoffmann, Hans-Jürgen', info: 'Postherpetische Neuralgie Th5', type: 'ambulant', status: 'active' },
  { id: 5, name: 'Al-Rashid, Fatima',  info: 'Fibromyalgie-Syndrom', type: 'stationär', status: 'active' },
]

const reports = [
  { id: 1, patient: 'Meier, Klaus',   type: 'Entlassungsbericht', date: '10.02.2026', status: 'Freigegeben' },
  { id: 2, patient: 'Schmidt, Petra', type: 'Aufnahmebericht',    date: '01.02.2026', status: 'Freigegeben' },
  { id: 3, patient: 'Bauer, Wolfgang', type: 'Entlassungsbericht', date: '05.02.2026', status: 'Versendet' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      
      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-5 group hover:border-primary/40">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-text-primary tracking-tight">{stat.value}</span>
                  {stat.subvalue && <span className="text-xs font-semibold text-text-muted">{stat.subvalue}</span>}
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl ${stat.iconBg} ${stat.gradient} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border-light flex items-center justify-between">
              <span className={`text-[10px] font-bold flex items-center gap-1 ${
                stat.trend === 'up' ? 'text-emerald-600 text-success-light/20' : stat.trend === 'down' ? 'text-blue-600' : 'text-slate-500'
              }`}>
                {stat.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                {stat.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
              <ChevronRight className="w-3 h-3 text-text-muted group-hover:text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* ── AI Alert Banner ── */}
      <div className="alert-banner alert-banner-warning shadow-sm">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span className="font-medium">KI-Vorschlag — ärztliche Prüfung und Freigabe erforderlich.</span>
      </div>

      {/* ── Two-column Main ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Aktuelle Patienten */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border-light flex items-center justify-between bg-surface-alt/50">
            <div>
              <h2 className="text-sm font-bold text-text-primary">Aktuelle Patienten</h2>
            </div>
            <button className="text-[11px] text-primary font-bold flex items-center gap-1 hover:underline">
              Alle <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-border-light">
            {patients.map((p) => (
              <div key={p.id} className="px-6 py-3.5 flex items-center gap-4 hover:bg-surface-hover/50 transition-colors cursor-pointer group">
                <div className="w-9 h-9 rounded-full bg-surface-alt border border-border flex items-center justify-center text-[10px] font-bold text-text-muted flex-shrink-0">
                  {p.name.split(',')[0][0]}{p.name.split(' ')[1]?.[0] || ''}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-text-primary truncate">{p.name}</div>
                  <div className="text-[11px] text-text-muted truncate">{p.info}</div>
                </div>
                <span className={`badge ${
                  p.type === 'stationär' ? 'badge-blue' : p.type === 'entlassen' ? 'badge-amber' : 'badge-green'
                }`}>
                  {p.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Letzte Arztbriefe */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border-light flex items-center justify-between bg-surface-alt/50">
            <div>
              <h2 className="text-sm font-bold text-text-primary">Letzte Arztbriefe</h2>
            </div>
            <button className="text-[11px] text-primary font-bold flex items-center gap-1 hover:underline focus:outline-none">
              Neuer Brief <Plus className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-border-light">
            {reports.map((r) => (
              <div key={r.id} className="px-6 py-3.5 flex items-center justify-between group cursor-pointer hover:bg-surface-hover/50 transition-colors">
                <div>
                  <div className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{r.patient}</div>
                  <div className="text-[11px] text-text-muted">{r.type} · {r.date}</div>
                </div>
                <span className={`badge ${getStatusBadge(r.status)}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Action Tiles (Original Base44 Style) ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button className="btn-tile">
          <div className="btn-tile-icon bg-blue-50 text-blue-600 shadow-sm border border-blue-100/50">
            <User className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-text-primary">Patient aufnehmen</span>
        </button>
        <button className="btn-tile">
          <div className="btn-tile-icon bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100/50">
            <FileText className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-text-primary">Arztbrief erstellen</span>
        </button>
        <button className="btn-tile">
          <div className="btn-tile-icon bg-violet-50 text-violet-600 shadow-sm border border-violet-100/50">
            <Activity className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-text-primary">Verlauf dokumentieren</span>
        </button>
        <button className="btn-tile">
          <div className="btn-tile-icon bg-emerald-50 text-emerald-600 shadow-sm border border-emerald-100/50">
            <TrendingUp className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-text-primary">Schmerz erfassen</span>
        </button>
      </div>
    </div>
  )
}
