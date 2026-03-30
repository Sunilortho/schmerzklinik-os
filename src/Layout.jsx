import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, FileText, TrendingUp,
  Activity, Code2, Menu, X, ChevronRight,
  Shield, LogOut, Search, Bell, Globe,
  AlertTriangle, BarChart3
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard',     icon: LayoutDashboard, path: '/dashboard',          page: 'Dashboard' },
  { name: 'Patienten',     icon: Users,           path: '/patientenliste',     page: 'Patientenliste' },
  { name: 'Arztbrief',     icon: FileText,        path: '/arztbrief',          page: 'ArztbriefEditor' },
  { name: 'Verlauf',       icon: Activity,        path: '/verlauf',            page: 'Verlaufsdokumentation' },
  { name: 'Schmerz',       icon: TrendingUp,      path: '/schmerzmessung',     page: 'Schmerzmessung' },
  { name: 'ICD / OPS',     icon: Code2,           path: '/icd-codierung',      page: 'ICDCodierung' },
  { name: 'Analytik',      icon: BarChart3,       path: '/analytik',           page: 'Analytik' },
]

export default function Layout({ children, currentPageName }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [lang, setLang] = useState('DE')
  const location = useLocation()

  const isActive = (page) => currentPageName === page

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "var(--font-sans)" }}>

      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col flex-shrink-0
          bg-sidebar text-sidebar-text
          transform transition-transform duration-300 ease-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-blue flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Shield className="w-4.5 h-4.5 text-white" style={{width:18,height:18}} />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight block leading-tight">
                Schmerzklinik
              </span>
              <span className="text-[10px] text-sidebar-text font-medium tracking-widest uppercase">
                Operating System
              </span>
            </div>
          </div>
          <button
            className="lg:hidden p-1.5 rounded-lg hover:bg-sidebar-hover transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5 text-sidebar-text" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto scrollbar-thin">
          <div className="text-[10px] font-semibold text-sidebar-text/50 uppercase tracking-[0.15em] px-3 mb-2">
            Klinik
          </div>
          {navItems.map((item) => {
            const active = isActive(item.page)
            return (
              <Link
                key={item.page}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-200 group relative
                  ${active
                    ? 'bg-primary/15 text-white'
                    : 'text-sidebar-text hover:text-white hover:bg-sidebar-hover'
                  }
                `}
              >
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary" />
                )}
                <item.icon
                  className={`flex-shrink-0 transition-colors ${active ? 'text-primary' : 'text-sidebar-text group-hover:text-white'}`}
                  style={{width:18, height:18}}
                />
                <span className="flex-1">{item.name}</span>
                {active && <ChevronRight className="w-3.5 h-3.5 text-primary/60" />}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/[0.06] p-3">
          <div className="px-3 py-2.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full gradient-blue flex items-center justify-center text-white text-xs font-bold shadow-md shadow-blue-500/20">
              A
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">Dr. Admin</div>
              <div className="text-[10px] text-sidebar-text truncate">Chefarzt</div>
            </div>
          </div>
          <div className="px-3 py-2 mt-1 flex items-center gap-1.5 text-[10px] text-sidebar-text/50">
            <Shield className="w-3 h-3" />
            <span className="font-semibold uppercase tracking-wider">DSGVO-konform</span>
          </div>
          <button className="w-full flex items-center gap-2 px-3 py-2 mt-1 rounded-lg text-sidebar-text/60 hover:text-red-400 hover:bg-sidebar-hover transition-all text-xs font-medium">
            <LogOut className="w-4 h-4" />
            Abmelden
          </button>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0 bg-surface-alt">

        {/* Top bar */}
        <header className="h-16 bg-surface border-b border-border px-4 lg:px-6 flex items-center gap-3 flex-shrink-0">
          <button
            className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-surface-hover transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5 text-text-secondary" />
          </button>

          {/* Page title */}
          <h1 className="text-lg font-semibold text-text-primary tracking-tight">
            {navItems.find(n => n.page === currentPageName)?.name || currentPageName}
          </h1>

          {/* Search */}
          <div className="flex-1 max-w-sm ml-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Patient suchen…"
                className="w-full pl-9 pr-4 h-9 text-sm rounded-xl border border-border bg-surface-alt
                           placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
                           transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* AI disclaimer */}
            <div className="hidden lg:flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs px-3 py-1.5 rounded-xl">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="font-medium">KI-Entwürfe erfordern ärztliche Prüfung</span>
            </div>

            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'DE' ? 'EN' : 'DE')}
              className="flex items-center gap-1 text-xs font-medium text-text-muted hover:text-text-primary px-2.5 py-1.5 rounded-lg border border-border hover:bg-surface-hover transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang}
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-xl hover:bg-surface-hover transition-colors">
              <Bell className="w-[18px] h-[18px] text-text-muted" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full animate-pulse-dot" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
