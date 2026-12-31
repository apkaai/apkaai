'use client'
import { useState } from 'react'
import { Sparkles, Users, Globe, Heart, Zap, BookOpen, Mic, Code2, Image, Video, ChevronRight, CheckCircle2, Loader2, GraduationCap, Briefcase, Store } from 'lucide-react'

const SEGMENTS = [
  {
    icon: <GraduationCap className="w-6 h-6" />, title: 'Students & Educators',
    desc: 'Free access to AI tools for learning, research and teaching. Verified .edu emails get premium plans at 70% off.',
    tools: ['ChatGPT', 'NotebookLM', 'Khanmigo', 'Grammarly'],
    color: 'from-blue-600 to-cyan-600', badge: '70% off for students',
  },
  {
    icon: <Store className="w-6 h-6" />, title: 'Small Businesses & MSMEs',
    desc: 'Affordable AI tools for Indian MSMEs — marketing, accounting, customer support and more in INR pricing.',
    tools: ['Jasper', 'HubSpot AI', 'Canva AI', 'Zapier AI'],
    color: 'from-orange-500 to-amber-500', badge: 'INR pricing',
  },
  {
    icon: <Briefcase className="w-6 h-6" />, title: 'Freelancers & Creators',
    desc: 'The AI toolkit for independent creators — video, writing, design, music and automation tools in one place.',
    tools: ['Runway', 'ElevenLabs', 'Midjourney', 'Copy.ai'],
    color: 'from-pink-600 to-rose-600', badge: 'Creator bundle',
  },
  {
    icon: <Heart className="w-6 h-6" />, title: 'NGOs & Social Impact',
    desc: 'Registered NGOs and social enterprises get free or heavily discounted access to apkaAI premium plans.',
    tools: ['All premium tools', 'Priority support', 'Custom onboarding'],
    color: 'from-green-600 to-emerald-600', badge: 'Free for NGOs',
  },
]

const AI_CATEGORIES = [
  { icon: <Code2 className="w-5 h-5" />,   label: 'Coding',         count: 8  },
  { icon: <Image className="w-5 h-5" />,   label: 'Image Gen',      count: 12 },
  { icon: <Video className="w-5 h-5" />,   label: 'Video AI',       count: 9  },
  { icon: <Mic className="w-5 h-5" />,     label: 'Voice & Audio',  count: 7  },
  { icon: <BookOpen className="w-5 h-5" />, label: 'Writing',        count: 11 },
  { icon: <Globe className="w-5 h-5" />,   label: 'AI Chat',        count: 10 },
  { icon: <Zap className="w-5 h-5" />,     label: 'Automation',     count: 8  },
  { icon: <Sparkles className="w-5 h-5" />, label: '+ More',        count: 42 },
]

export default function AIForAllPage() {
  const [form, setForm] = useState({ name: '', email: '', segment: '', city: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(212,175,55,0.2),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5" /> AI for All — apkaAI Initiative
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Making AI Accessible<br />
            <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">to Every Indian</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            From students in tier-3 cities to NGOs in rural India — apkaAI is democratising access to 107+ premium AI tools with affordable INR pricing, vernacular support and digital literacy programmes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm mb-8">
            <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 px-5 py-3 text-center">
              <div className="text-2xl font-extrabold text-yellow-400">2.8L+</div>
              <div className="text-xs text-slate-500">Users empowered</div>
            </div>
            <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 px-5 py-3 text-center">
              <div className="text-2xl font-extrabold text-yellow-400">450+</div>
              <div className="text-xs text-slate-500">Cities reached</div>
            </div>
            <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 px-5 py-3 text-center">
              <div className="text-2xl font-extrabold text-yellow-400">107+</div>
              <div className="text-xs text-slate-500">AI tools, free to explore</div>
            </div>
            <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 px-5 py-3 text-center">
              <div className="text-2xl font-extrabold text-yellow-400">₹0</div>
              <div className="text-xs text-slate-500">Cost to browse</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="/tools" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold transition-all shadow-lg">
              <Sparkles className="w-4 h-4" /> Explore All 107 Tools Free
            </a>
            <a href="#programs" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              View Programs <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* AI Categories */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white text-center mb-3">107+ AI tools — all free to explore</h2>
        <p className="text-slate-400 text-center mb-10">No sign-up needed to browse. Find the right AI tool for any task.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {AI_CATEGORIES.map(c => (
            <a key={c.label} href="/tools"
              className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-all p-5 text-center group">
              <div className="text-yellow-400 flex justify-center mb-3 group-hover:scale-110 transition-transform">{c.icon}</div>
              <p className="text-white font-semibold text-sm">{c.label}</p>
              <p className="text-slate-500 text-xs mt-1">{c.count} tools</p>
            </a>
          ))}
        </div>
      </section>

      {/* Segments */}
      <section id="programs" className="bg-white/[0.02] border-y border-white/5 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-3">Special programs for every segment</h2>
          <p className="text-slate-400 text-center mb-10">Dedicated access and pricing for the communities that need AI the most.</p>
          <div className="grid sm:grid-cols-2 gap-5">
            {SEGMENTS.map(s => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-yellow-500/20 transition-all p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-lg`}>{s.icon}</div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">{s.badge}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tools.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-3xl mx-auto px-4 py-14 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Our mission</h2>
        <p className="text-slate-400 leading-relaxed mb-6">
          India has 1.4 billion people. Only a fraction have access to the AI tools reshaping the global economy.
          apkaAI&apos;s &quot;AI for All&quot; initiative breaks down three barriers: <span className="text-yellow-400">language</span> (vernacular support),
          <span className="text-yellow-400"> price</span> (INR-first, no dollar conversion) and <span className="text-yellow-400">awareness</span> (digital literacy workshops across tier-2 and tier-3 cities).
        </p>
        <a href="#register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold transition-all">
          <Heart className="w-4 h-4" /> Join the Movement
        </a>
      </section>

      {/* Register */}
      <section id="register" className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Register for AI for All</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Students, NGOs, MSMEs and creators — register to unlock special pricing and resources.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Welcome to AI for All! 🎉</h3>
            <p className="text-slate-400">We&apos;ll send your special access details to <span className="text-green-400">{form.email}</span> within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Your name *</label>
                <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Email *</label>
                <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">I am a *</label>
                <select required value={form.segment} onChange={e => set('segment', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                  <option value="">Select...</option>
                  <option>Student</option><option>Teacher / Educator</option><option>MSME / Small Business</option>
                  <option>Freelancer / Creator</option><option>NGO / Social Worker</option><option>Job Seeker</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">City</label>
                <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="Your city"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-60 text-black font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Registering…</> : <><Sparkles className="w-4 h-4" />Register for AI for All</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
