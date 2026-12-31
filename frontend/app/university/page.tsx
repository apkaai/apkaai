'use client'
import { useState } from 'react'
import { GraduationCap, BookOpen, Users, Award, ChevronRight, CheckCircle2, Loader2, Brain, Zap, Shield, Globe, FileText, BarChart3 } from 'lucide-react'

const FEATURES = [
  { icon: <Brain className="w-5 h-5" />,     title: 'AI Answer Evaluation',  desc: 'Auto-grade subjective and objective answer sheets with detailed per-question feedback.', color: 'from-purple-600 to-violet-600' },
  { icon: <FileText className="w-5 h-5" />,  title: 'Assignment Management', desc: 'Upload, distribute and collect assignments. AI grades and returns feedback instantly.', color: 'from-blue-600 to-cyan-600' },
  { icon: <BarChart3 className="w-5 h-5" />, title: 'Performance Analytics', desc: 'Track student progress, identify weak areas and generate detailed academic reports.', color: 'from-green-600 to-emerald-600' },
  { icon: <Users className="w-5 h-5" />,     title: 'Batch Management',      desc: 'Manage multiple courses, batches and departments from a single dashboard.', color: 'from-orange-500 to-amber-500' },
  { icon: <Shield className="w-5 h-5" />,    title: 'Anti-cheating',         desc: 'AI detects plagiarism, copied answers and unusual patterns in submissions.', color: 'from-red-600 to-rose-600' },
  { icon: <Globe className="w-5 h-5" />,     title: 'Multi-language support', desc: 'Evaluate answers in Hindi, English, Tamil, Telugu and 10+ Indian languages.', color: 'from-indigo-600 to-purple-600' },
]

const STATS = [
  { label: 'Universities', value: '50+' },
  { label: 'Students served', value: '2L+' },
  { label: 'Papers graded', value: '15L+' },
  { label: 'Time saved', value: '80%' },
]

const PLANS = [
  { name: 'Department', price: '₹9,999/mo', students: 'Up to 500 students', features: ['AI answer evaluation', 'Assignment management', 'Basic analytics', 'Email support'] },
  { name: 'University', price: '₹29,999/mo', students: 'Up to 5,000 students', features: ['Everything in Department', 'Multi-batch management', 'Advanced analytics', 'Anti-plagiarism', 'Dedicated support'], popular: true },
  { name: 'Enterprise', price: 'Custom', students: 'Unlimited students', features: ['Everything in University', 'Custom integrations', 'On-premise option', 'SLA guarantee', '24/7 support', 'API access'] },
]

export default function UniversityPage() {
  const [form, setForm] = useState({ name: '', email: '', university: '', role: '', students: '' })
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(139,92,246,0.2),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-5">
            <GraduationCap className="w-3.5 h-3.5" /> apkaAI for Universities
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            AI-Powered University<br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Management Platform</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Automate answer sheet evaluation, assignment grading and student analytics. Save 80% evaluation time across your institution.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            {STATS.map(s => (
              <div key={s.label} className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 text-center">
                <div className="text-2xl font-extrabold text-purple-400">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 text-white font-bold transition-all shadow-lg">
              <Zap className="w-4 h-4" /> Request Free Demo
            </a>
            <a href="https://apkaai.com/university/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              Login to Platform <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Everything your institution needs</h2>
        <p className="text-slate-400 text-center mb-10">From answer sheet evaluation to full academic analytics — one platform for the entire institution.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/20 transition-all p-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-lg`}>{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section className="max-w-5xl mx-auto px-4 py-10 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Pricing for every institution size</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(p => (
            <div key={p.name} className={`rounded-2xl border p-6 relative ${p.popular ? 'border-purple-500/40 bg-purple-500/5' : 'border-white/10 bg-white/[0.03]'}`}>
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-violet-700 text-white text-xs font-bold">Most Popular</span>}
              <h3 className="text-white font-bold text-xl mb-1">{p.name}</h3>
              <p className="text-2xl font-extrabold text-purple-400 mb-1">{p.price}</p>
              <p className="text-slate-500 text-xs mb-5">{p.students}</p>
              <ul className="space-y-2.5 mb-6">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${p.popular ? 'bg-gradient-to-r from-purple-600 to-violet-700 text-white' : 'border border-white/15 text-slate-300 hover:border-white/30'}`}>
                {p.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Request a free demo</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Our team will set up a personalised demo for your institution within 24 hours.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Demo requested!</h3>
            <p className="text-slate-400">We&apos;ll contact <span className="text-green-400">{form.email}</span> within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Your name *</label>
                <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Dr. Sharma"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Work email *</label>
                <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@university.edu"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">University / Institution *</label>
              <input required value={form.university} onChange={e => set('university', e.target.value)} placeholder="e.g. Delhi University"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Your role</label>
                <select value={form.role} onChange={e => set('role', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60">
                  <option value="">Select...</option>
                  <option>Vice Chancellor</option><option>Dean / HOD</option><option>Professor</option>
                  <option>IT Administrator</option><option>Registrar</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Student count</label>
                <input value={form.students} onChange={e => set('students', e.target.value)} placeholder="e.g. 5000"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 disabled:opacity-60 text-white font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting…</> : <><GraduationCap className="w-4 h-4" />Request Demo</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
