'use client'
import { useState } from 'react'
import { CalendarCheck, Clock, Video, CheckCircle2, Loader2, ChevronRight, Users, Zap, Shield, Globe } from 'lucide-react'

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']

const FEATURES_COVERED = [
  'Live walkthrough of all AI tools',
  'AI Dubbing & Lip-Sync demo',
  'apkaAI Agent (Bedrock) live demo',
  'Video Studio capabilities',
  'Pricing & plan recommendations',
  'Q&A with product specialist',
]

const WHY = [
  { icon: <Zap className="w-5 h-5" />,   title: '30-min focused session', desc: 'No fluff — just the features relevant to your use case.' },
  { icon: <Users className="w-5 h-5" />, title: 'Dedicated specialist',   desc: 'A product expert walks you through everything live.' },
  { icon: <Shield className="w-5 h-5" />,title: 'No commitment',          desc: 'Zero obligation. Cancel or reschedule any time.' },
  { icon: <Globe className="w-5 h-5" />, title: 'Google Meet / Teams',    desc: 'Join from anywhere via your preferred video platform.' },
]

function getDates() {
  const dates: { label: string; value: string; dayName: string }[] = []
  const d = new Date()
  while (dates.length < 7) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      dates.push({
        label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        value: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      })
    }
  }
  return dates
}

export default function DemoPage() {
  const dates = getDates()
  const [selectedDate, setSelectedDate] = useState(dates[0].value)
  const [selectedTime, setSelectedTime] = useState('')
  const [form, setForm] = useState({ name: '', email: '', company: '', role: '', useCase: '' })
  const [loading, setLoading] = useState(false)
  const [booked, setBooked] = useState(false)

  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedTime) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setBooked(true) }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(34,197,94,0.2),transparent)]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-5">
            <CalendarCheck className="w-3.5 h-3.5" /> Book a Live Demo
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            See apkaAI in action<br />
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">live with an expert</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Get a personalised 30-minute demo of the full apkaAI platform — AI tools, dubbing, video studio, proposals and more.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-[1fr_420px] gap-10">

        {/* Left — info */}
        <div className="space-y-10">
          {/* Why attend */}
          <div>
            <h2 className="text-xl font-bold text-white mb-5">Why book a demo?</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {WHY.map((w) => (
                <div key={w.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
                    {w.icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{w.title}</p>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What we'll cover */}
          <div>
            <h2 className="text-xl font-bold text-white mb-5">What we&apos;ll cover</h2>
            <ul className="space-y-3">
              {FEATURES_COVERED.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white font-semibold">30 minutes</p>
              <p className="text-slate-400 text-sm">Via Google Meet or Microsoft Teams</p>
            </div>
            <Video className="w-5 h-5 text-slate-500 ml-auto" />
          </div>
        </div>

        {/* Right — booking form */}
        <div>
          {booked ? (
            <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Demo booked! 🎉</h3>
              <p className="text-slate-400 text-sm mb-1">
                Your demo is confirmed for <span className="text-white font-medium">{selectedDate} at {selectedTime}</span>.
              </p>
              <p className="text-slate-400 text-sm mb-6">
                A calendar invite and Google Meet link will be sent to <span className="text-green-400">{form.email}</span>.
              </p>
              <button onClick={() => setBooked(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold text-sm transition-all">
                Book another slot
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
              <h3 className="text-white font-bold text-lg">Schedule your demo</h3>

              {/* Date picker */}
              <div>
                <label className="text-xs text-slate-400 mb-2 block">Select date *</label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {dates.map((d) => (
                    <button key={d.value} type="button" onClick={() => setSelectedDate(d.value)}
                      className={`flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-xl border text-sm transition-all ${
                        selectedDate === d.value
                          ? 'border-green-500 bg-green-500/10 text-green-400'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20'
                      }`}>
                      <span className="text-xs">{d.dayName}</span>
                      <span className="font-bold">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time picker */}
              <div>
                <label className="text-xs text-slate-400 mb-2 block">Select time (IST) *</label>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button key={t} type="button" onClick={() => setSelectedTime(t)}
                      className={`py-2 rounded-xl border text-sm font-medium transition-all ${
                        selectedTime === t
                          ? 'border-green-500 bg-green-500/10 text-green-400'
                          : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact details */}
              <div className="space-y-3 pt-1">
                <input required value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="Your full name *"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
                <input required type="email" value={form.email} onChange={e => set('email', e.target.value)}
                  placeholder="Work email *"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
                <input value={form.company} onChange={e => set('company', e.target.value)}
                  placeholder="Company name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
                <select value={form.role} onChange={e => set('role', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-500/60">
                  <option value="">Your role</option>
                  <option>Founder / CEO</option><option>Product Manager</option><option>Developer</option>
                  <option>Marketing</option><option>Sales</option><option>Other</option>
                </select>
                <textarea rows={2} value={form.useCase} onChange={e => set('useCase', e.target.value)}
                  placeholder="What do you want to explore? (optional)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60 resize-none" />
              </div>

              {!selectedTime && (
                <p className="text-xs text-amber-400">Please select a time slot above.</p>
              )}

              <button type="submit" disabled={loading || !selectedTime}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold transition-all shadow-lg shadow-green-900/20">
                {loading
                  ? <><Loader2 className="w-4 h-4 animate-spin" />Booking…</>
                  : <><CalendarCheck className="w-4 h-4" />Confirm Demo</>}
              </button>

              <p className="text-xs text-slate-500 text-center">
                By booking you agree to our <a href="/privacy" className="text-slate-400 underline underline-offset-2">Privacy Policy</a>. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
