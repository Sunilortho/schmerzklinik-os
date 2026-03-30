import React, { useState } from 'react'
import {
  FileText, User, Calendar, Save, Send,
  Sparkles, RotateCcw, Copy, Download,
  ChevronDown, AlertTriangle, CheckCircle2
} from 'lucide-react'

const templates = [
  'Entlassbrief',
  'Verlaufsbericht',
  'Konsilbericht',
  'Überweisungsbrief',
  'Befundbericht',
]

const sampleText = `Sehr geehrte Kolleginnen und Kollegen,

wir berichten über unsere o.g. Patientin, die sich vom 18.03.2026 bis 30.03.2026 in unserer stationären schmerztherapeutischen Behandlung befand.

Diagnosen:
1. Chronisches Schmerzsyndrom bei Polyneuropathie (G62.9, R52.1)
2. Diabetes mellitus Typ 2 (E11.9)
3. Arterielle Hypertonie (I10)

Schmerzanamnese:
Die Patientin berichtet über seit ca. 3 Jahren bestehende, progrediente brennende Schmerzen in beiden Füßen und Unterschenkeln mit Ausstrahlung bis in die Knie. Die Schmerzintensität wird auf der NRS mit 8/10 in Ruhe und 9/10 bei Belastung angegeben.

Durchgeführte Therapie:
- Multimodale Schmerztherapie
- Medikamentöse Einstellung: Pregabalin 2x150mg, Duloxetin 60mg
- Physiotherapie, Ergotherapie
- Psychologische Schmerztherapie
- TENS-Behandlung

Verlauf und Ergebnis:
Unter der multimodalen Therapie konnte eine deutliche Schmerzreduktion auf NRS 4/10 erzielt werden. Die Patientin erlernte Strategien zur Schmerzbewältigung.

Empfehlungen:
- Fortsetzung der medikamentösen Therapie
- Ambulante Physiotherapie 2x/Woche
- Wiedervorstellung in unserer Schmerzambulanz in 4 Wochen

Mit freundlichen kollegialen Grüßen`

export default function ArztbriefEditor() {
  const [template, setTemplate] = useState('Entlassbrief')
  const [content, setContent] = useState(sampleText)
  const [aiSuggestion, setAiSuggestion] = useState(false)

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Arztbrief Editor</h2>
          <p className="text-sm text-text-muted mt-1">KI-unterstützte Arztbrieferstellung</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-text-primary bg-surface border border-border hover:bg-surface-hover transition-all">
            <Save className="w-4 h-4" />
            Speichern
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all">
            <Send className="w-4 h-4" />
            Freigeben
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Sidebar controls */}
        <div className="xl:col-span-1 space-y-4">
          {/* Patient */}
          <div className="glass-card p-4">
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">Patient</label>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-alt border border-border-light">
              <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center">
                <span className="text-xs font-bold text-primary-dark">BU</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-text-primary">Becker, Ursula</div>
                <div className="text-xs text-text-muted">*11.06.1948 · Zi. 215</div>
              </div>
            </div>
          </div>

          {/* Template */}
          <div className="glass-card p-4">
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">Vorlage</label>
            <div className="relative">
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="w-full appearance-none px-3 py-2.5 pr-8 rounded-xl border border-border bg-surface text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                {templates.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>
          </div>

          {/* AI assistant */}
          <div className="glass-card p-4">
            <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-2">KI-Assistent</label>
            <button
              onClick={() => setAiSuggestion(!aiSuggestion)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold gradient-violet text-white shadow-lg shadow-violet-500/20 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              Brief generieren
            </button>
            {aiSuggestion && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>KI-generierter Entwurf — ärztliche Prüfung und Freigabe erforderlich.</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="glass-card p-4 space-y-2">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-hover transition-colors">
              <Copy className="w-4 h-4" /> Kopieren
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-hover transition-colors">
              <Download className="w-4 h-4" /> PDF Export
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-hover transition-colors">
              <RotateCcw className="w-4 h-4" /> Zurücksetzen
            </button>
          </div>
        </div>

        {/* Editor */}
        <div className="xl:col-span-3 glass-card overflow-hidden flex flex-col">
          <div className="px-6 py-3 border-b border-border-light flex items-center justify-between bg-surface-alt/50">
            <div className="flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-primary" />
              <span className="font-semibold text-text-primary">{template}</span>
              <span className="text-text-muted">— Becker, Ursula</span>
            </div>
            <span className="badge badge-amber">Entwurf</span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 min-h-[500px] p-6 text-sm leading-relaxed text-text-primary bg-transparent resize-none focus:outline-none"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
          <div className="px-6 py-3 border-t border-border-light bg-surface-alt/50 flex items-center justify-between text-xs text-text-muted">
            <span>{content.length} Zeichen</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Automatisch gespeichert
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
