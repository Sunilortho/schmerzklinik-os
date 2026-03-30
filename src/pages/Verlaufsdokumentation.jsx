import React, { useState } from 'react'
import {
  Clock, User, ChevronDown, 
  Sparkles, AlertCircle, FileText,
  Calendar, Activity
} from 'lucide-react'

export default function Verlaufsdokumentation() {
  const [patient, setPatient] = useState('')
  const [category, setCategory] = useState('Visite')
  const [notes, setNotes] = useState('')

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Verlauf</h2>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mr-2">KI-Vorschläge · Arzt prüft & bestätigt</span>
        </div>
      </div>

      {/* AI Alert Banner */}
      <div className="alert-banner alert-banner-warning shadow-sm">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span className="font-medium">KI-Vorschlag — ärztliche Prüfung und Freigabe erforderlich.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left: Input Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-sm font-bold text-text-primary">Neuer Verlaufseintrag</h3>
            
            <div className="space-y-4">
              {/* Patient */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Patient</label>
                <div className="relative">
                  <select
                    value={patient}
                    onChange={(e) => setPatient(e.target.value)}
                    className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt font-medium"
                  >
                    <option value="">Patient wählen...</option>
                    <option value="1">singh, sunil</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                </div>
              </div>

              {/* Grid: Category & NRS */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Kategorie</label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt font-medium"
                    >
                      <option value="Visite">Visite</option>
                      <option value="Konsil">Konsil</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">NRS-Schmerzwert</label>
                  <div className="relative">
                    <select className="w-full appearance-none pl-4 pr-10 h-10 text-sm rounded-xl border border-border bg-surface-alt font-medium">
                      {Array.from({ length: 11 }, (_, i) => <option key={i} value={i}>{i}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Kurzeingabe */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Kurzeingabe / Stichpunkte</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Pat. berichtet über Schmerzreduktion, NRS von 7 auf 4..."
                  className="w-full h-32 p-4 text-sm rounded-xl border border-border bg-surface-alt resize-none focus:outline-none"
                />
              </div>

              {/* Generate Button */}
              <button className="w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.01]">
                <Sparkles className="w-4 h-4" />
                Verlauf generieren
              </button>
            </div>
          </div>
        </div>

        {/* Right: Timeline View */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6 h-full">
            <h3 className="text-sm font-bold text-text-primary mb-6">Verlauf</h3>
            
            <div className="timeline">
              {/* Item 1 */}
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[12px] font-extrabold text-text-primary">2026-03-22</span>
                  <span className="text-[11px] text-text-muted font-medium opacity-60">01:43</span>
                  <span className="badge badge-blue">Visite</span>
                  <span className="badge badge-blue px-2 font-black">NRS 7</span>
                </div>
                
                <div className="space-y-4 text-[13px] leading-relaxed text-text-secondary select-text">
                  <div className="space-y-1">
                    <p><strong>**Visite:**</strong> 05. November 2023</p>
                    <p><strong>**Patient:**</strong> Sunil Singh</p>
                    <p><strong>**Geburtsdatum:**</strong> [geb. am ?]</p>
                    <p><strong>**Aktenzeichen:**</strong> [Aktennummer ?]</p>
                    <p><strong>**Hauptdiagnose:**</strong> Chronische Lumbago</p>
                  </div>
                  
                  <p><strong>**Aktueller NRS-Schmerzwert:**</strong> 7/10</p>
                  
                  <div className="space-y-1">
                    <p><strong>**Anamnesebefund:**</strong></p>
                    <p>Der Patient klagt über anhaltende Rückenschmerzen, lokalisiert im Lendenbereich, die seit [Dauer der Befindlichkeit ?] persistieren. Die Schmerzintensität wird von ihm mit 7 auf der numerischen Schmerzskala (NRS) bewertet. Er berichtet von einer Schmerzvermehrung bei Bewegung, insbesondere nach längeren Gehstrecken (mehr als 200 m). Im Ruhezustand sind die Schmerzen etwas gelindert, jedoch besteht eine deutliche Einschränkung der Mobilität und Lebensqualität.</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p><strong>**Klinischer Befund:**</strong></p>
                    <p>Bei der körperlichen Untersuchung zeigt sich eine ausgeprägte Muskelverspannung der paravertebralen Muskulatur im Lendenbereich. Die Flexion des Rumpfes ist eingeschränkt, mit Schmerzen bei der Bewegungsdurchführung. Es besteht keine neurologische Ausfälle in den unteren Extremitäten, Reflexe sind tendenziell intakt, jedoch zeigt sich eine Druckempfindlichkeit über den Lendenwirbelsäulenbereich.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
