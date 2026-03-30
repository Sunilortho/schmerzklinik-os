import React from 'react'
import {
  Users, FileText, TrendingUp, Activity,
  ArrowUpRight, ArrowDownRight, Clock,
  ChevronRight, Bed, User, AlertCircle,
  CheckCircle2, Send, FilePlus, HeartPulse
} from 'lucide-react'

/* ── Mock Data ── */
const stats = [
  {
    label: 'Patienten gesamt',
    value: '147',
    change: '+12',
    trend: 'up',
    icon: Users,
    gradient: 'gradient-blue',
    shadow: 'shadow-blue-500/20',
  },
  {
    label: 'Arztbriefe',
    value: '89',
    change: '+5 diese Woche',
    trend: 'up',
    icon: FileText,
    gradient: 'gradient-emerald',
    shadow: 'shadow-emerald-500/20',
  },
  {
    label: 'Ø Schmerzwert',
    value: '4.2',
    change: '-0.8 vs. Vormonat',
    trend: 'down',
    icon: TrendingUp,
    gradient: 'gradient-amber',
    shadow: 'shadow-amber-500/20',
  },
  {
    label: 'Verlaufseinträge',
    value: '312',
    change: '+28 heute',
    trend: 'up',
    icon: Activity,
    gradient: 'gradient-violet',
    shadow: 'shadow-violet-500/20',
  },
]

const patients = [
  { id: 1, name: 'Müller, Hans',       dob: '14.03.1958', type: 'stationär', pain: 6, room: '201',  since: '25.03.2026' },
  { id: 2, name: 'Schmidt, Maria',     dob: '22.07.1972', type: 'ambulant',   pain: 3, room: '–',    since: '28.03.2026' },
  { id: 3, name: 'Weber, Thomas',      dob: '05.11.1965', type: 'stationär', pain: 7, room: '304',  since: '20.03.2026' },
  { id: 4, name: 'Fischer, Anna',      dob: '18.09.1980', type: 'ambulant',   pain: 4, room: '–',    since: '29.03.2026' },
  { id: 5, name: 'Wagner, Karl',       dob: '30.01.1955', type: 'stationär', pain: 5, room: '108',  since: '22.03.2026' },
  { id: 6, name: 'Becker, Ursula',     dob: '11.06.1948', type: 'stationär', pain: 8, room: '215',  since: '18.03.2026' },
]

const reports = [
  { id: 1, patient: 'Müller, Hans',       type: 'Entlassbrief',     status: 'Freigegeben', date: '29.03.2026' },
  { id: 2, patient: 'Weber, Thomas',      type: 'Verlaufsbericht',  status: 'Entwurf',     date: '29.03.2026' },
  { id: 3, patient: 'Fischer, Anna',      type: 'Konsilbericht',    status: 'Versendet',   date: '28.03.2026' },
  { id: 4, patient: 'Becker, Ursula',     type: 'Entlassbrief',     status: 'Entwurf',     date: '28.03.2026' },
  { id: 5, patient: 'Schmidt, Maria',     type: 'Befundbericht',    status: 'Freigegeben', date: '27.03.2026' },
]

function getPainColor(pain) {
  if (pain <= 3) return 'text-emerald-600 bg-emerald-50'
  if (pain <= 5) return 'text-amber-600 bg-amber-50'
  if (pain <= 7) return 'text-orange-600 bg-orange-50'
  return 'text-red-600 bg-red-50'
}

function getStatusBadge(status) {
  switch(status) {
    case 'Freigegeben': return 'badge-green'
    case 'Versendet':   return 'badge-blue'
    case 'Entwurf':     return 'badge-amber'
    default:            return 'badge-blue'
  }
}

function getStatusIcon(status) {
  switch(status) {
    case 'Freigegeben': return <CheckCircle2 className="w-3.5 h-3.5" />
    case 'Versendet':   return <Send className="w-3.5 h-3.5" />
    case 'Entwurf':     return <FilePlus className="w-3.5 h-3.5" />
    default:            return null
  }
}

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in-up">

      {/* ── Quick Actions ── */}
      <div className="flex flex-wrap items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <FilePlus className="w-4 h-4" />
          Neuer Arztbrief
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-text-primary bg-surface border border-border hover:bg-surface-hover transition-all hover:scale-[1.02] active:scale-[0.98]">
          <User className="w-4 h-4" />
          Patient aufnehmen
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-text-primary bg-surface border border-border hover:bg-surface-hover transition-all hover:scale-[1.02] active:scale-[0.98]">
          <HeartPulse className="w-4 h-4" />
          Schmerzmessung
        </button>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="glass-card p-5 flex flex-col gap-4"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={`w-11 h-11 rounded-xl ${stat.gradient} flex items-center justify-center shadow-lg ${stat.shadow}`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
                stat.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-blue-700 bg-blue-50'
              }`}>
                {stat.trend === 'up'
                  ? <ArrowUpRight className="w-3 h-3" />
                  : <ArrowDownRight className="w-3 h-3" />
                }
                {stat.change}
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-text-primary tracking-tight">{stat.value}</div>
              <div className="text-sm text-text-muted mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Two-column: Patients + Reports ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Active Patients */}
        <div className="xl:col-span-3 glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border-light flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-text-primary">Aktive Patienten</h2>
              <p className="text-xs text-text-muted mt-0.5">{patients.length} Patienten in Behandlung</p>
            </div>
            <button className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
              Alle anzeigen <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-border-light">
            {patients.map((p) => (
              <div
                key={p.id}
                className="px-6 py-3.5 flex items-center gap-4 hover:bg-surface-hover/50 transition-colors cursor-pointer group"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-primary-dark">
                    {p.name.split(',')[0][0]}{p.name.split(' ')[1]?.[0] || ''}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-text-primary truncate group-hover:text-primary transition-colors">
                    {p.name}
                  </div>
                  <div className="text-xs text-text-muted mt-0.5 flex items-center gap-2">
                    <span>*{p.dob}</span>
                    {p.room !== '–' && (
                      <>
                        <span className="text-text-muted/40">·</span>
                        <span className="flex items-center gap-1"><Bed className="w-3 h-3" />Zi. {p.room}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Type badge */}
                <span className={`badge ${p.type === 'stationär' ? 'badge-blue' : 'badge-violet'} hidden sm:inline-flex`}>
                  {p.type}
                </span>

                {/* Pain score */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${getPainColor(p.pain)}`}>
                  {p.pain}
                </div>

                {/* Since */}
                <div className="hidden md:flex items-center gap-1 text-xs text-text-muted">
                  <Clock className="w-3 h-3" />
                  {p.since}
                </div>

                <ChevronRight className="w-4 h-4 text-text-muted/40 group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="xl:col-span-2 glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border-light flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-text-primary">Letzte Berichte</h2>
              <p className="text-xs text-text-muted mt-0.5">{reports.length} aktuelle Dokumente</p>
            </div>
            <button className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
              Alle <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-border-light">
            {reports.map((r) => (
              <div
                key={r.id}
                className="px-6 py-3.5 hover:bg-surface-hover/50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors truncate">
                    {r.patient}
                  </span>
                  <span className={`badge ${getStatusBadge(r.status)} flex items-center gap-1`}>
                    {getStatusIcon(r.status)}
                    {r.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{r.type}</span>
                  <span>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Stats Footer ── */}
      <div className="glass-card p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Stationär',              value: '4', icon: Bed,          color: 'text-blue-600' },
            { label: 'Ambulant',                value: '2', icon: User,         color: 'text-violet-600' },
            { label: 'Kritische Schmerzwerte',  value: '1', icon: AlertCircle,  color: 'text-red-500' },
            { label: 'Berichte ausstehend',     value: '2', icon: Clock,        color: 'text-amber-600' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-surface-alt flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-text-primary">{item.value}</div>
                <div className="text-xs text-text-muted">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
