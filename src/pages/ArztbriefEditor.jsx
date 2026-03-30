import React, { useState } from 'react'
import {
  FileText, User, Save, Send,
  Sparkles, RotateCcw, Copy, Download,
  ChevronDown, AlertTriangle, CheckCircle2,
  AlertCircle
} from 'lucide-react'

const tabs = ['Eingabe', 'Bearbeiten', 'Vorschau', 'Gespeicherte Briefe']

export default function ArztbriefEditor() {
  const [activeTab, setActiveTab] = useState('Eingabe')
  const [patient, setPatient] = useState('')
  const [reportType, setReportType] = useState('Entlassungsbericht')
  const [language, setLanguage] = useState('Deutsch')
  const [notes, setNotes] = useState('')

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Arztbrief</h2>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mr-2">KI-Vorschläge · Arzt prüft & bestätigt</span>
        </div>
      </div>

      {/* Navigation Tabs (Base44 Style) */}
      <div className="flex items-center gap-1 bg-surface-alt/50 p-1 rounded-xl border border-border-light w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === tab
                ? 'bg-white text-primary shadow-sm border border-border-light'
                : 'text-text-muted hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 space-y-6">
          
          {/* AI Banner Disclaimer */}
          <div className="alert-banner alert-banner-warning shadow-sm">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-[12px] uppercase tracking-wide">Hinweis gemäß EU AI Act & Arztvorbehalt</p>
              <p className="text-[11px] leading-relaxed opacity-90">
                Alle KI-generierten Texte, Codierungsvorschläge und Zusammenfassungen dienen ausschließlich als Unterstützung. Die letztendliche Verantwortung für alle medizinischen Dokumentationen und Entscheidungen liegt beim behandelnden Arzt. Inhalte sind vor der Verwendung zu prüfen und ggf. anzupassen.
              </p>
            </div>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Patient</label>
              <div className="relative">
                <select
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                >
                  <option value="">Patient wählen...</option>
                  <option value="1">singh, sunil</option>
                  <option value="2">Meier, Klaus</option>
                  <option value="3">Bauer, Wolfgang</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Brieftyp</label>
              <div className="relative">
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                >
                  <option value="Entlassungsbericht">Entlassungsbericht</option>
                  <option value="Aufnahmebericht">Aufnahmebericht</option>
                  <option value="Verlaufsbericht">Verlaufsbericht</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Eingabesprache</label>
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                >
                  <option value="Deutsch">Deutsch</option>
                  <option value="Englisch">Englisch</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Notes Input */}
          <div className="space-y-2 pt-2">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Ärztliche Notizen / Diktat</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Geben Sie hier Ihre Notizen ein – in Ihrer bevorzugten Sprache. Die KI generiert daraus einen strukturierten deutschen Arztbrief..."
              className="w-full min-h-[300px] p-5 text-sm rounded-xl border border-border bg-surface-alt placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none leading-relaxed overflow-hidden"
            />
          </div>

          {/* Action Button */}
          <div className="flex justify-start">
            <button className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
              <Sparkles className="w-4 h-4" />
              Arztbrief generieren
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
