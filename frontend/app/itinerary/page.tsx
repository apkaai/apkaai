'use client'
import { useState, useRef } from 'react'
import {
  MapPin, Users, Clock, Wallet, Plane, Sparkles, Download,
  FileText, Presentation, Upload, Edit3, Plus, Trash2,
  ChevronDown, CheckCircle2, Loader2, RefreshCw, X, Calendar,
  Camera, Coffee, Utensils, Mountain, Waves, Building2, Leaf
} from 'lucide-react'

// ── Types ─────────────────────────────────────────────────────────────────────
interface ItineraryDay {
  day: number
  date?: string
  title: string
  morning: string
  afternoon: string
  evening: string
  meals: string
  accommodation: string
  tips?: string
}

interface ItineraryData {
  destination: string
  duration: number
  groupSize: string
  tripType: string
  budget: string
  interests: string
  days: ItineraryDay[]
  totalCost?: string
  bestTime?: string
  currency?: string
}

const TRIP_TYPES = ['Leisure', 'Adventure', 'Cultural', 'Business', 'Honeymoon', 'Family', 'Solo']
const BUDGETS    = ['Budget', 'Moderate', 'Luxury', 'Ultra-Luxury']
const DURATIONS  = ['3 Days', '4 Days', '5 Days', '6 Days', '7 Days', '8 Days', '10 Days', '14 Days']
const GROUPS     = ['Solo', '2 People', '3-4 People', '5-8 People', '9+ People']

const INTEREST_TAGS = [
  { label: 'Beaches',   icon: <Waves className="w-3.5 h-3.5" /> },
  { label: 'Mountains', icon: <Mountain className="w-3.5 h-3.5" /> },
  { label: 'Heritage',  icon: <Building2 className="w-3.5 h-3.5" /> },
  { label: 'Nature',    icon: <Leaf className="w-3.5 h-3.5" /> },
  { label: 'Food Tour', icon: <Utensils className="w-3.5 h-3.5" /> },
  { label: 'Cafes',     icon: <Coffee className="w-3.5 h-3.5" /> },
  { label: 'Photography', icon: <Camera className="w-3.5 h-3.5" /> },
]

// ── Sample generated itinerary ─────────────────────────────────────────────
function generateSampleItinerary(form: {
  destination: string; duration: string; groupSize: string;
  tripType: string; budget: string; interests: string
}): ItineraryData {
  const days = parseInt(form.duration) || 5
  const dest = form.destination || 'Kerala'
  return {
    destination: dest,
    duration: days,
    groupSize: form.groupSize,
    tripType: form.tripType,
    budget: form.budget,
    interests: form.interests,
    totalCost: form.budget === 'Budget' ? '₹8,000–12,000/person' :
               form.budget === 'Moderate' ? '₹18,000–25,000/person' :
               form.budget === 'Luxury'   ? '₹45,000–70,000/person' : '₹1,20,000+/person',
    bestTime: 'October – February',
    currency: 'INR',
    days: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      title: i === 0 ? `Arrival in ${dest}` :
             i === days - 1 ? `Departure from ${dest}` :
             `Explore ${dest} — Day ${i + 1}`,
      morning: i === 0 ? 'Arrive at airport/station. Check in to hotel. Freshen up.' :
               `Morning walk or yoga. Explore ${dest} highlights nearby.`,
      afternoon: i === days - 1 ? 'Check out. Last-minute shopping.' :
                 `Guided sightseeing — temples, markets, local attractions.`,
      evening: i === days - 1 ? 'Head to airport/station. Safe journey home.' :
               `Sunset point visit. Local street food exploration.`,
      meals: `Breakfast: Hotel | Lunch: Local restaurant | Dinner: ${i % 2 === 0 ? 'Rooftop restaurant' : 'Street food market'}`,
      accommodation: i === days - 1 ? 'Check-out' : `${form.budget} hotel in ${dest} city center`,
      tips: i === 0 ? 'Carry light summer clothes and sunscreen.' :
            i === days - 1 ? 'Book return tickets in advance.' : undefined,
    })),
  }
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function ItineraryPage() {
  const [mode, setMode]           = useState<'build' | 'update'>('build')
  const [form, setForm]           = useState({
    destination: '', interests: 'sightseeing, food, culture',
    duration: '5 Days', groupSize: '2 People', tripType: 'Leisure', budget: 'Moderate',
  })
  const [building, setBuilding]   = useState(false)
  const [itinerary, setItinerary] = useState<ItineraryData | null>(null)
  const [editingDay, setEditingDay] = useState<number | null>(null)
  const [editForm, setEditForm]   = useState<Partial<ItineraryDay>>({})

  // Update mode state
  const [uploadedFile, setUploadedFile]     = useState<File | null>(null)
  const [uploadParsing, setUploadParsing]   = useState(false)
  const [uploadedItinerary, setUploadedItinerary] = useState<ItineraryData | null>(null)
  const [updateForm, setUpdateForm]         = useState({
    destination: '', newDays: '', extraInterests: '', changeBudget: '', changeGroupSize: '',
  })
  const [regenerating, setRegenerating]     = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  function setF(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }
  function toggleInterest(label: string) {
    const cur = form.interests.split(',').map(s => s.trim()).filter(Boolean)
    const idx = cur.findIndex(s => s.toLowerCase() === label.toLowerCase())
    if (idx >= 0) cur.splice(idx, 1); else cur.push(label)
    setF('interests', cur.join(', '))
  }

  // ── Build itinerary ──────────────────────────────────────────────────────
  async function buildItinerary(e: React.FormEvent) {
    e.preventDefault()
    if (!form.destination.trim()) return
    setBuilding(true)
    setItinerary(null)
    await new Promise(r => setTimeout(r, 2500))
    setItinerary(generateSampleItinerary(form))
    setBuilding(false)
  }

  // ── Handle file upload (PDF/PPT) ─────────────────────────────────────────
  function handleFileUpload(file: File) {
    const allowed = ['application/pdf','application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowed.some(t => file.type === t) && !file.name.match(/\.(pdf|ppt|pptx|docx)$/i)) {
      alert('Please upload a PDF, PPT, PPTX or DOCX file')
      return
    }
    setUploadedFile(file)
    setUploadParsing(true)
    // Simulate parsing the uploaded file
    setTimeout(() => {
      const parsed: ItineraryData = {
        destination: 'Rajasthan (from uploaded file)',
        duration: 5, groupSize: '2 People', tripType: 'Cultural',
        budget: 'Moderate', interests: 'heritage, food, culture',
        totalCost: '₹22,000/person', bestTime: 'October – February', currency: 'INR',
        days: [
          { day: 1, title: 'Arrival in Jaipur', morning: 'Arrive at Jaipur airport. Check in to hotel.', afternoon: 'Visit Hawa Mahal and City Palace.', evening: 'Dinner at Chokhi Dhani.', meals: 'Lunch: Local | Dinner: Chokhi Dhani', accommodation: 'Hotel in Jaipur' },
          { day: 2, title: 'Jaipur Sightseeing', morning: 'Amber Fort morning visit (less crowded).', afternoon: 'Jantar Mantar & Nahargarh Fort.', evening: 'Shopping at Johari Bazaar.', meals: 'All meals: Local restaurants', accommodation: 'Hotel in Jaipur' },
          { day: 3, title: 'Jaipur to Jodhpur', morning: 'Drive to Jodhpur (5 hrs). Check in.', afternoon: 'Mehrangarh Fort.', evening: 'Clock Tower market exploration.', meals: 'Breakfast: Hotel | Lunch: Road trip | Dinner: Local', accommodation: 'Hotel in Jodhpur' },
          { day: 4, title: 'Jodhpur to Udaipur', morning: 'Jaswant Thada. Drive to Udaipur.', afternoon: 'City Palace, Lake Pichola.', evening: 'Boat ride on Lake Pichola.', meals: 'All meals: Hotel + local', accommodation: 'Lake view hotel Udaipur' },
          { day: 5, title: 'Udaipur & Departure', morning: 'Saheliyon Ki Bari garden.', afternoon: 'Last-minute shopping. Head to airport.', evening: 'Departure.', meals: 'Breakfast: Hotel | Lunch: Local', accommodation: 'Check-out' },
        ],
      }
      setUploadedItinerary(parsed)
      setUpdateForm(f => ({ ...f, destination: parsed.destination }))
      setUploadParsing(false)
    }, 2000)
  }

  // ── Regenerate updated itinerary ─────────────────────────────────────────
  async function regenerateItinerary(e: React.FormEvent) {
    e.preventDefault()
    if (!uploadedItinerary) return
    setRegenerating(true)
    await new Promise(r => setTimeout(r, 2500))

    const extraDays = parseInt(updateForm.newDays) || 0
    const updated: ItineraryData = {
      ...uploadedItinerary,
      destination: updateForm.destination || uploadedItinerary.destination,
      budget: updateForm.changeBudget || uploadedItinerary.budget,
      groupSize: updateForm.changeGroupSize || uploadedItinerary.groupSize,
      interests: uploadedItinerary.interests + (updateForm.extraInterests ? `, ${updateForm.extraInterests}` : ''),
      duration: uploadedItinerary.duration + extraDays,
      days: [
        ...uploadedItinerary.days,
        ...Array.from({ length: extraDays }, (_, i) => ({
          day: uploadedItinerary.duration + i + 1,
          title: `New Day ${uploadedItinerary.duration + i + 1} — Extended Visit`,
          morning: 'Explore newly added destination highlights.',
          afternoon: 'Local market and cultural experience.',
          evening: 'Leisure and dining.',
          meals: 'All meals: Local restaurants',
          accommodation: `${updateForm.changeBudget || uploadedItinerary.budget} hotel`,
        })),
      ],
    }
    setItinerary(updated)
    setRegenerating(false)
    // Scroll to result
    setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  // ── Inline day edit ──────────────────────────────────────────────────────
  function startEditDay(day: ItineraryDay) {
    setEditingDay(day.day)
    setEditForm({ ...day })
  }
  function saveEditDay() {
    if (!itinerary || editingDay === null) return
    setItinerary({
      ...itinerary,
      days: itinerary.days.map(d => d.day === editingDay ? { ...d, ...editForm } as ItineraryDay : d),
    })
    setEditingDay(null)
    setEditForm({})
  }
  function addNewDay() {
    if (!itinerary) return
    const newDay: ItineraryDay = {
      day: itinerary.days.length + 1,
      title: `Day ${itinerary.days.length + 1} — New Day`,
      morning: 'Morning activity', afternoon: 'Afternoon activity',
      evening: 'Evening activity', meals: 'All meals: TBD',
      accommodation: 'Hotel TBD',
    }
    setItinerary({ ...itinerary, duration: itinerary.duration + 1, days: [...itinerary.days, newDay] })
  }
  function removeDay(dayNum: number) {
    if (!itinerary) return
    const days = itinerary.days.filter(d => d.day !== dayNum).map((d, i) => ({ ...d, day: i + 1 }))
    setItinerary({ ...itinerary, duration: days.length, days })
  }

  // ── Export PDF (browser print) ───────────────────────────────────────────
  function exportPDF() { window.print() }

  // ── Export PPT (download as HTML presentation) ───────────────────────────
  function exportPPT() {
    if (!itinerary) return
    const slides = itinerary.days.map(d => `
      <div style="page-break-after:always;padding:40px;font-family:Arial;background:#1a0a40;color:#fff;min-height:100vh">
        <h1 style="color:#D4AF37;font-size:2em;margin-bottom:8px">Day ${d.day}: ${d.title}</h1>
        <hr style="border-color:#D4AF37;margin:12px 0"/>
        <p><strong style="color:#FFD700">🌅 Morning:</strong> ${d.morning}</p>
        <p style="margin-top:12px"><strong style="color:#FFD700">☀️ Afternoon:</strong> ${d.afternoon}</p>
        <p style="margin-top:12px"><strong style="color:#FFD700">🌙 Evening:</strong> ${d.evening}</p>
        <p style="margin-top:16px;font-size:0.9em;color:#ccc"><strong>🍽️ Meals:</strong> ${d.meals}</p>
        <p style="margin-top:6px;font-size:0.9em;color:#ccc"><strong>🏨 Stay:</strong> ${d.accommodation}</p>
        ${d.tips ? `<p style="margin-top:12px;background:rgba(212,175,55,0.1);padding:10px;border-radius:8px;font-size:0.85em">💡 ${d.tips}</p>` : ''}
      </div>`).join('')

    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
      <title>${itinerary.destination} Itinerary</title>
      <style>body{margin:0;padding:0}</style></head><body>
      <div style="page-break-after:always;padding:60px;font-family:Arial;background:linear-gradient(135deg,#1a0a40,#0d0700);color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center">
        <div>
          <h1 style="font-size:3em;color:#D4AF37;margin-bottom:16px">✈️ ${itinerary.destination}</h1>
          <h2 style="color:#fff;font-weight:300;margin-bottom:24px">${itinerary.duration}-Day ${itinerary.tripType} Itinerary</h2>
          <div style="display:flex;gap:24px;justify-content:center;flex-wrap:wrap;font-size:0.9em;color:#ccc">
            <span>👥 ${itinerary.groupSize}</span>
            <span>💰 ${itinerary.budget}</span>
            <span>📅 ${itinerary.duration} Days</span>
            ${itinerary.totalCost ? `<span>💵 ${itinerary.totalCost}</span>` : ''}
          </div>
        </div>
      </div>
      ${slides}
      </body></html>`

    const blob = new Blob([html], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${itinerary.destination.replace(/[^a-z0-9]/gi, '_')}_itinerary.html`
    a.click()
  }

  const activeInterests = form.interests.split(',').map(s => s.trim().toLowerCase())

  return (
    <div className="min-h-screen bg-[#0D0700] text-slate-100 pt-20">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 px-4 border-b border-yellow-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(212,175,55,0.2),transparent)]" />
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=60')" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold mb-5">
            <Plane className="w-3.5 h-3.5" /> AI-Powered Travel Planner
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Build Your Perfect<br />
            <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              Travel Itinerary
            </span>
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Enter your destination and get a complete day-by-day plan with PDF and PowerPoint export — in seconds.
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {INTEREST_TAGS.map(t => (
              <span key={t.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm cursor-default">
                {t.icon} {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mode Toggle ──────────────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-2xl">
          <button onClick={() => setMode('build')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              mode === 'build' ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black shadow-lg' : 'text-slate-400 hover:text-white'
            }`}>
            <Sparkles className="w-4 h-4" /> Build New Itinerary
          </button>
          <button onClick={() => setMode('update')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              mode === 'update' ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black shadow-lg' : 'text-slate-400 hover:text-white'
            }`}>
            <Upload className="w-4 h-4" /> Update Previous Itinerary
          </button>
        </div>
      </div>

      {/* ── BUILD MODE ───────────────────────────────────────────────────── */}
      {mode === 'build' && (
        <section className="max-w-2xl mx-auto px-4 pb-10">
          <form onSubmit={buildItinerary} className="rounded-2xl border border-yellow-900/20 bg-white/[0.03] p-6 space-y-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Plane className="w-5 h-5 text-yellow-400" /> Trip Details
            </h2>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">DESTINATION *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input required value={form.destination} onChange={e => setF('destination', e.target.value)}
                  placeholder="e.g. Kerala, Rajasthan, Goa"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-2 block">INTERESTS</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {INTEREST_TAGS.map(t => {
                  const active = activeInterests.includes(t.label.toLowerCase())
                  return (
                    <button key={t.label} type="button" onClick={() => toggleInterest(t.label)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        active ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                      }`}>
                      {t.icon} {t.label}
                    </button>
                  )
                })}
              </div>
              <input value={form.interests} onChange={e => setF('interests', e.target.value)}
                placeholder="Or type custom interests..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Clock className="w-3 h-3" /> DURATION</label>
                <div className="relative">
                  <select value={form.duration} onChange={e => setF('duration', e.target.value)}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                    {DURATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Users className="w-3 h-3" /> GROUP SIZE</label>
                <div className="relative">
                  <select value={form.groupSize} onChange={e => setF('groupSize', e.target.value)}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                    {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Plane className="w-3 h-3" /> TRIP TYPE</label>
                <div className="relative">
                  <select value={form.tripType} onChange={e => setF('tripType', e.target.value)}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                    {TRIP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Wallet className="w-3 h-3" /> BUDGET</label>
                <div className="relative">
                  <select value={form.budget} onChange={e => setF('budget', e.target.value)}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                    {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                </div>
              </div>
            </div>

            <button type="submit" disabled={building}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-60 text-black font-bold text-base transition-all shadow-lg">
              {building ? <><Loader2 className="w-5 h-5 animate-spin" />Building your itinerary…</> : <><Sparkles className="w-5 h-5" />✨ Build AI Itinerary</>}
            </button>
          </form>
        </section>
      )}

      {/* ── UPDATE MODE ──────────────────────────────────────────────────── */}
      {mode === 'update' && (
        <section className="max-w-2xl mx-auto px-4 pb-10 space-y-5">

          {/* Upload zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed transition-all cursor-pointer p-10 text-center ${
              uploadedFile
                ? 'border-green-500/40 bg-green-500/5'
                : 'border-yellow-500/30 hover:border-yellow-500/60 hover:bg-yellow-500/5'
            }`}
          >
            <input ref={fileInputRef} type="file" accept=".pdf,.ppt,.pptx,.docx" className="hidden"
              onChange={e => { const f = e.target.files?.[0]; if (f) handleFileUpload(f) }} />

            {uploadParsing ? (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 text-yellow-400 animate-spin" />
                <p className="text-white font-semibold">Reading your itinerary file…</p>
                <p className="text-slate-400 text-sm">Extracting days, destinations and activities</p>
              </div>
            ) : uploadedFile ? (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">{uploadedFile.name}</p>
                    <p className="text-slate-400 text-xs">{(uploadedFile.size / 1024).toFixed(0)} KB · {uploadedFile.type || 'document'}</p>
                  </div>
                </div>
                <button onClick={e => { e.stopPropagation(); setUploadedFile(null); setUploadedItinerary(null) }}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
                <p className="text-white font-semibold text-lg mb-1">Upload your previous itinerary</p>
                <p className="text-slate-400 text-sm mb-4">PDF, PPT, PPTX or DOCX — we&apos;ll read the existing data</p>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium">
                  <Upload className="w-3.5 h-3.5" /> Choose File
                </span>
              </>
            )}
          </div>

          {/* Update options (shown after file is parsed) */}
          {uploadedItinerary && !uploadParsing && (
            <form onSubmit={regenerateItinerary} className="rounded-2xl border border-yellow-900/20 bg-white/[0.03] p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <p className="text-white font-semibold">Itinerary loaded — make your changes below</p>
              </div>

              {/* Summary of loaded itinerary */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-sm space-y-1">
                <p className="text-slate-300"><span className="text-slate-500">Destination:</span> {uploadedItinerary.destination}</p>
                <p className="text-slate-300"><span className="text-slate-500">Duration:</span> {uploadedItinerary.duration} days</p>
                <p className="text-slate-300"><span className="text-slate-500">Type:</span> {uploadedItinerary.tripType} · {uploadedItinerary.budget}</p>
                <p className="text-slate-300"><span className="text-slate-500">Interests:</span> {uploadedItinerary.interests}</p>
              </div>

              <h3 className="text-white font-semibold flex items-center gap-2 pt-2">
                <Edit3 className="w-4 h-4 text-yellow-400" /> What do you want to update?
              </h3>

              <div>
                <label className="text-xs text-slate-400 mb-1 block">Change destination (or leave same)</label>
                <input value={updateForm.destination} onChange={e => setUpdateForm(f => ({ ...f, destination: e.target.value }))}
                  placeholder={uploadedItinerary.destination}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Add extra days</label>
                  <input type="number" min="0" max="14" value={updateForm.newDays}
                    onChange={e => setUpdateForm(f => ({ ...f, newDays: e.target.value }))}
                    placeholder="e.g. 2"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Change budget</label>
                  <div className="relative">
                    <select value={updateForm.changeBudget} onChange={e => setUpdateForm(f => ({ ...f, changeBudget: e.target.value }))}
                      className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                      <option value="">Keep same</option>
                      {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Change group size</label>
                  <div className="relative">
                    <select value={updateForm.changeGroupSize} onChange={e => setUpdateForm(f => ({ ...f, changeGroupSize: e.target.value }))}
                      className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                      <option value="">Keep same</option>
                      {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Add interests</label>
                  <input value={updateForm.extraInterests} onChange={e => setUpdateForm(f => ({ ...f, extraInterests: e.target.value }))}
                    placeholder="e.g. adventure, spa"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
                </div>
              </div>

              <button type="submit" disabled={regenerating}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-60 text-black font-bold transition-all shadow-lg">
                {regenerating
                  ? <><Loader2 className="w-5 h-5 animate-spin" />Regenerating updated itinerary…</>
                  : <><RefreshCw className="w-5 h-5" />Regenerate Updated Itinerary</>}
              </button>
            </form>
          )}
        </section>
      )}

      {/* ── RESULT ───────────────────────────────────────────────────────── */}
      {itinerary && (
        <section id="result" className="max-w-4xl mx-auto px-4 pb-20">

          {/* Summary card */}
          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6 mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  ✈️ {itinerary.destination}
                </h2>
                <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                  <span>📅 {itinerary.duration} Days</span>
                  <span>👥 {itinerary.groupSize}</span>
                  <span>🏷️ {itinerary.tripType}</span>
                  <span>💰 {itinerary.budget}</span>
                  {itinerary.totalCost && <span className="text-yellow-400 font-semibold">💵 {itinerary.totalCost}</span>}
                </div>
              </div>
              {/* Export buttons */}
              <div className="flex flex-wrap gap-2">
                <button onClick={addNewDay}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-slate-300 hover:text-white transition-all">
                  <Plus className="w-4 h-4" /> Add Day
                </button>
                <button onClick={exportPDF}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 hover:text-red-300 text-sm font-semibold transition-all">
                  <FileText className="w-4 h-4" /> Export PDF
                </button>
                <button onClick={exportPPT}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black text-sm font-bold transition-all">
                  <Presentation className="w-4 h-4" /> Export PPT
                </button>
              </div>
            </div>
          </div>

          {/* Day cards */}
          <div className="space-y-4">
            {itinerary.days.map((day) => (
              <div key={day.day} className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
                {editingDay === day.day ? (
                  /* Edit form */
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-bold">Edit Day {day.day}</h3>
                      <button onClick={() => setEditingDay(null)} className="text-slate-400 hover:text-white">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <input value={editForm.title || ''} onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))}
                      placeholder="Day title" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60" />
                    <textarea rows={2} value={editForm.morning || ''} onChange={e => setEditForm(f => ({ ...f, morning: e.target.value }))}
                      placeholder="Morning activity" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60 resize-none" />
                    <textarea rows={2} value={editForm.afternoon || ''} onChange={e => setEditForm(f => ({ ...f, afternoon: e.target.value }))}
                      placeholder="Afternoon activity" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60 resize-none" />
                    <textarea rows={2} value={editForm.evening || ''} onChange={e => setEditForm(f => ({ ...f, evening: e.target.value }))}
                      placeholder="Evening activity" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60 resize-none" />
                    <input value={editForm.meals || ''} onChange={e => setEditForm(f => ({ ...f, meals: e.target.value }))}
                      placeholder="Meals" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60" />
                    <input value={editForm.accommodation || ''} onChange={e => setEditForm(f => ({ ...f, accommodation: e.target.value }))}
                      placeholder="Accommodation" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60" />
                    <input value={editForm.tips || ''} onChange={e => setEditForm(f => ({ ...f, tips: e.target.value }))}
                      placeholder="Tips (optional)" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500/60" />
                    <div className="flex gap-2 pt-1">
                      <button onClick={saveEditDay}
                        className="flex-1 py-2 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold text-sm">
                        Save Changes
                      </button>
                      <button onClick={() => setEditingDay(null)}
                        className="px-4 py-2 rounded-xl border border-white/10 text-slate-400 hover:text-white text-sm">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* View mode */
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center text-black font-bold text-xs flex-shrink-0">
                            {day.day}
                          </span>
                          <h3 className="text-white font-bold">{day.title}</h3>
                        </div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button onClick={() => startEditDay(day)}
                          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-yellow-400 transition-all" title="Edit day">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => removeDay(day.day)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all" title="Remove day">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3 text-sm mb-3">
                      <div className="rounded-lg bg-white/[0.03] border border-white/5 p-3">
                        <p className="text-yellow-400 text-xs font-semibold mb-1">🌅 MORNING</p>
                        <p className="text-slate-300 leading-relaxed">{day.morning}</p>
                      </div>
                      <div className="rounded-lg bg-white/[0.03] border border-white/5 p-3">
                        <p className="text-yellow-400 text-xs font-semibold mb-1">☀️ AFTERNOON</p>
                        <p className="text-slate-300 leading-relaxed">{day.afternoon}</p>
                      </div>
                      <div className="rounded-lg bg-white/[0.03] border border-white/5 p-3">
                        <p className="text-yellow-400 text-xs font-semibold mb-1">🌙 EVENING</p>
                        <p className="text-slate-300 leading-relaxed">{day.evening}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                      <span>🍽️ {day.meals}</span>
                      <span>🏨 {day.accommodation}</span>
                    </div>
                    {day.tips && (
                      <div className="mt-3 rounded-lg bg-yellow-500/5 border border-yellow-500/15 px-3 py-2 text-xs text-yellow-300">
                        💡 {day.tips}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom export bar */}
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <button onClick={addNewDay}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              <Plus className="w-4 h-4" /> Add Another Day
            </button>
            <button onClick={exportPDF}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 hover:text-red-300 font-semibold transition-all">
              <FileText className="w-4 h-4" /> Download PDF
            </button>
            <button onClick={exportPPT}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold transition-all shadow-lg">
              <Presentation className="w-4 h-4" /> Download PPT
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
