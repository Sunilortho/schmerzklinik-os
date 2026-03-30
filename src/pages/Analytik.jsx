import React from 'react'
import {
  BarChart3, TrendingUp, TrendingDown, Users,
  Activity, FileText, Calendar, ArrowUpRight,
  ArrowDownRight, Clock, Target
} from 'lucide-react'

const kpis = [
  { label: 'Ø Aufenthaltsdauer',     value: '12.3',  unit: 'Tage',    change: '-1.2', trend: 'down', good: true },
  { label: 'Ø NRS bei Entlassung',   value: '3.8',   unit: '/10',     change: '-0.5', trend: 'down', good: true },
  { label: 'Schmerzreduktion',       value: '48',    unit: '%',       change: '+3.2', trend: 'up',   good: true },
  { label: 'Wiederaufnahme-Rate',    value: '8.2',   unit: '%',       change: '+0.8', trend: 'up',   good: false },
]

const monthlyData = [
  { month: 'Okt', patients: 38, reports: 32, avgNrs: 4.8 },
  { month: 'Nov', patients: 42, reports: 38, avgNrs: 4.5 },
  { month: 'Dez', patients: 35, reports: 30, avgNrs: 4.6 },
  { month: 'Jan', patients: 44, reports: 40, avgNrs: 4.3 },
  { month: 'Feb', patients: 48, reports: 42, avgNrs: 4.1 },
  { month: 'Mär', patients: 47, reports: 45, avgNrs: 4.2 },
]

const topDiagnoses = [
  { diagnosis: 'Chronisches Schmerzsyndrom', count: 42, pct: 28.6 },
  { diagnosis: 'Lumbalgie / Lumboischialgie', count: 35, pct: 23.8 },
  { diagnosis: 'Polyneuropathie',             count: 28, pct: 19.0 },
  { diagnosis: 'Schmerzstörung (F45.41)',     count: 22, pct: 15.0 },
  { diagnosis: 'Migräne / Kopfschmerz',       count: 15, pct: 10.2 },
  { diagnosis: 'Sonstige',                    count: 5,  pct: 3.4 },
]

export default function Analytik() {
  const maxPatients = Math.max(...monthlyData.map(d => d.patients))

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Analytik</h2>
          <p className="text-sm text-text-muted mt-1">Klinische Kennzahlen & Auswertungen</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-muted bg-surface border border-border px-3 py-2 rounded-xl">
          <Calendar className="w-3.5 h-3.5" />
          <span className="font-medium">Okt 2025 — Mär 2026</span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi, i) => (
          <div key={kpi.label} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">{kpi.label}</span>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg ${
                kpi.good
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-red-700 bg-red-50'
              }`}>
                {kpi.trend === 'up'
                  ? <ArrowUpRight className="w-3 h-3" />
                  : <ArrowDownRight className="w-3 h-3" />
                }
                {kpi.change}
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-text-primary">{kpi.value}</span>
              <span className="text-sm text-text-muted font-medium">{kpi.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="xl:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-text-primary">Patienten / Monat</h3>
            <div className="flex items-center gap-4 text-xs text-text-muted">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-primary" />Patienten</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />Berichte</span>
            </div>
          </div>
          <div className="flex items-end gap-3 h-48">
            {monthlyData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex gap-1 items-end" style={{ height: '160px' }}>
                  <div
                    className="flex-1 rounded-t-lg bg-primary/80 transition-all hover:bg-primary"
                    style={{ height: `${(d.patients / maxPatients) * 100}%` }}
                    title={`${d.patients} Patienten`}
                  />
                  <div
                    className="flex-1 rounded-t-lg bg-emerald-400/80 transition-all hover:bg-emerald-400"
                    style={{ height: `${(d.reports / maxPatients) * 100}%` }}
                    title={`${d.reports} Berichte`}
                  />
                </div>
                <span className="text-xs font-semibold text-text-muted">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Diagnoses */}
        <div className="glass-card p-6">
          <h3 className="text-base font-bold text-text-primary mb-5">Top Diagnosen</h3>
          <div className="space-y-4">
            {topDiagnoses.map((d, idx) => (
              <div key={d.diagnosis}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-primary font-medium truncate mr-3">{d.diagnosis}</span>
                  <span className="text-xs font-bold text-text-muted flex-shrink-0">{d.pct}%</span>
                </div>
                <div className="w-full h-2 bg-surface-alt rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      idx === 0 ? 'bg-primary' :
                      idx === 1 ? 'bg-blue-400' :
                      idx === 2 ? 'bg-violet-400' :
                      idx === 3 ? 'bg-amber-400' :
                      idx === 4 ? 'bg-emerald-400' :
                      'bg-slate-300'
                    }`}
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NRS Trend */}
      <div className="glass-card p-6">
        <h3 className="text-base font-bold text-text-primary mb-5">Ø NRS bei Entlassung — Trend</h3>
        <div className="flex items-end gap-4 h-32">
          {monthlyData.map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs font-bold text-text-primary">{d.avgNrs}</span>
              <div className="w-full flex justify-center" style={{ height: '100px' }}>
                <div
                  className="w-3 rounded-full bg-gradient-to-t from-emerald-400 to-amber-400 transition-all"
                  style={{ height: `${(d.avgNrs / 10) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-text-muted">{d.month}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-emerald-600 font-semibold">
          <TrendingDown className="w-4 h-4" />
          <span>Durchschnittlicher Schmerzwert sinkt — positiver Trend</span>
        </div>
      </div>
    </div>
  )
}
