import React, { useState } from 'react'
import {
  Activity, User, ChevronDown, 
  Search, Clock, TrendingUp, AlertCircle
} from 'lucide-react'

export default function Schmerzmessung() {
  const [patient, setPatient] = useState('')
  const [painValue, setPainValue] = useState(5)
  const [location, setLocation] = useState('')
  const [character, setCharacter] = useState('')

  const getPainColor = (val) => {
    if (val <= 3) return 'text-emerald-500'
    if (val <= 6) return 'text-orange-500'
    return 'text-red-500'
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">Schmerz</h2>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mr-2">KI-Vorschläge · Arzt prüft & bestätigt</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Schmerzerfassung */}
        <div className="glass-card p-8 space-y-6">
          <h3 className="text-sm font-bold text-text-primary">Schmerzerfassung</h3>
          
          <div className="space-y-4">
            {/* Patient Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Patient</label>
              <div className="relative">
                <select
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  className="w-full appearance-none pl-4 pr-10 h-11 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                >
                  <option value="">Patient wählen...</option>
                  <option value="1">singh, sunil</option>
                  <option value="2">Meier, Klaus</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>

            {/* Skala Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Skala</label>
              <div className="relative">
                <select
                  className="w-full appearance-none pl-4 pr-10 h-11 text-sm rounded-xl border border-border bg-surface-alt font-medium"
                  defaultValue="NRS"
                >
                  <option value="NRS">NRS (Numerische Rating-Skala)</option>
                  <option value="VAS">VAS (Visuelle Analogskala)</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>

            {/* Pain Slider */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Schmerzwert</label>
                <span className={`text-2xl font-black ${getPainColor(painValue)}`}>{painValue}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={painValue}
                onChange={(e) => setPainValue(parseInt(e.target.value))}
                className="w-full h-2 bg-surface-alt border border-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex items-center justify-between text-[10px] text-text-muted font-bold uppercase tracking-tighter">
                <span>0 – kein Schmerz</span>
                <span>10 – stärkster Schmerz</span>
              </div>
            </div>

            {/* Lokalisation */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Schmerzlokalisation</label>
              <input
                type="text"
                placeholder="z.B. LWS, re. Schulter..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-11 px-4 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
              />
            </div>

            {/* Charakter */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Schmerzcharakter</label>
              <div className="relative">
                <select
                  value={character}
                  onChange={(e) => setCharacter(e.target.value)}
                  className="w-full appearance-none pl-4 pr-10 h-11 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                >
                  <option value="">Auswählen...</option>
                  <option value="brennend">Brennend</option>
                  <option value="dumpf">Dumpf</option>
                  <option value="stechend">Stechend</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              </div>
            </div>

            {/* Bemerkung */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider ml-1">Bemerkung</label>
              <textarea
                className="w-full h-24 p-4 text-sm rounded-xl border border-border bg-surface-alt focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all resize-none"
              />
            </div>

            {/* Save Button */}
            <button className="w-full h-11 rounded-xl text-sm font-bold text-white gradient-blue shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] mt-2">
              Messung speichern
            </button>
          </div>
        </div>

        {/* Right: Messhistorie */}
        <div className="glass-card p-8 min-h-[400px] flex flex-col">
          <h3 className="text-sm font-bold text-text-primary mb-8">Messhistorie</h3>
          
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
             <div className="w-16 h-16 rounded-3xl bg-surface-alt flex items-center justify-center text-text-muted/20 border border-border/50">
               <TrendingUp className="w-8 h-8" />
             </div>
             <div>
               <p className="text-sm font-bold text-text-primary">Keine Daten verfügbar</p>
               <p className="text-xs text-text-muted mt-1">Bitte wählen Sie einen Patienten.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
