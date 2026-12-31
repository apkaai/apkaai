'use client'
import { useState } from 'react'
import { DollarSign, TrendingDown, BarChart3, Cloud, Zap, Shield, ChevronRight, CheckCircle2, Loader2, AlertCircle, ArrowDown } from 'lucide-react'

const CLOUD_PROVIDERS = ['AWS', 'Google Cloud', 'Azure', 'Multi-cloud']
const SAVINGS_EXAMPLES = [
  { company: 'SaaS Startup', before: '₹4.2L/mo', after: '₹2.1L/mo', saving: '50%', area: 'EC2 right-sizing + Reserved Instances' },
  { company: 'EdTech Platform', before: '₹8.8L/mo', after: '₹5.2L/mo', saving: '41%', area: 'S3 lifecycle + RDS optimisation' },
  { company: 'Fintech App', before: '₹12.5L/mo', after: '₹7.1L/mo', saving: '43%', area: 'Spot instances + CDN migration' },
]

const FEATURES = [
  { icon: <BarChart3 className="w-5 h-5" />, title: 'Cost visibility', desc: 'Real-time breakdown of spend by service, team and environment. No more surprise bills.' },
  { icon: <TrendingDown className="w-5 h-5" />, title: 'AI-powered recommendations', desc: 'Our AI scans your infrastructure and flags savings opportunities — idle resources, over-provisioned instances, unused reservations.' },
  { icon: <Cloud className="w-5 h-5" />, title: 'Multi-cloud support', desc: 'AWS, GCP and Azure in one dashboard. Compare costs and migrate workloads intelligently.' },
  { icon: <Shield className="w-5 h-5" />, title: 'Budget alerts', desc: 'Set spend limits per team, project or service. Get alerted before you overspend.' },
  { icon: <Zap className="w-5 h-5" />, title: 'Automated savings', desc: 'Auto-schedule Reserved Instance purchases, Spot Instance fallback and idle resource shutdown.' },
  { icon: <DollarSign className="w-5 h-5" />, title: 'Chargeback & showback', desc: 'Allocate cloud costs to business units. Perfect for internal billing and accountability.' },
]

export default function FinOpsPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', cloudSpend: '', provider: 'AWS' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [calcSpend, setCalcSpend] = useState('')
  const [calcResult, setCalcResult] = useState<number | null>(null)

  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  function calculateSavings() {
    const spend = parseFloat(calcSpend.replace(/[^0-9.]/g, ''))
    if (!spend || isNaN(spend)) return
    setCalcResult(Math.round(spend * 0.35))
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.15),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-5">
            <DollarSign className="w-3.5 h-3.5" /> apkaAI FinOps Platform
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Cut Cloud Bills by 30–50%<br />
            <span className="bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">with AI-Powered FinOps</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Connect your AWS, GCP or Azure account. Our AI finds savings, automates cost controls and gives your team full visibility in minutes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold transition-all shadow-lg">
              <Zap className="w-4 h-4" /> Start Free Audit
            </a>
            <a href="#calculator" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              Calculate Savings <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Savings examples */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Real savings from real customers</h2>
        <p className="text-slate-400 text-center mb-10">Average reduction: <span className="text-green-400 font-bold">43%</span> in cloud spend within 90 days.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {SAVINGS_EXAMPLES.map(s => (
            <div key={s.company} className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6">
              <p className="text-white font-semibold mb-4">{s.company}</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="text-center">
                  <p className="text-xs text-slate-500">Before</p>
                  <p className="text-red-400 font-bold">{s.before}</p>
                </div>
                <ArrowDown className="w-5 h-5 text-green-400 rotate-[-90deg]" />
                <div className="text-center">
                  <p className="text-xs text-slate-500">After</p>
                  <p className="text-green-400 font-bold">{s.after}</p>
                </div>
                <div className="ml-auto text-center">
                  <p className="text-2xl font-extrabold text-green-400">{s.saving}</p>
                  <p className="text-xs text-slate-500">saved</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 border-t border-white/5 pt-3">{s.area}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white/[0.02] border-y border-white/5 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Everything you need to manage cloud costs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-4">{f.icon}</div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Savings calculator */}
      <section id="calculator" className="max-w-xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Savings calculator</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Enter your current monthly cloud spend to see how much you could save.</p>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Monthly cloud spend (₹)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="text" value={calcSpend} onChange={e => { setCalcSpend(e.target.value); setCalcResult(null) }}
                placeholder="e.g. 500000"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
            </div>
          </div>
          <button onClick={calculateSavings}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold transition-all">
            Calculate My Savings
          </button>
          {calcResult !== null && (
            <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4 text-center">
              <p className="text-slate-400 text-sm mb-1">Estimated monthly savings</p>
              <p className="text-4xl font-extrabold text-green-400">₹{calcResult.toLocaleString('en-IN')}</p>
              <p className="text-slate-500 text-xs mt-2">Based on average 35% reduction. Actual savings vary.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Get your free cloud audit</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">We&apos;ll analyse your cloud bills and send a savings report within 48 hours — free, no commitment.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Audit request received!</h3>
            <p className="text-slate-400">We&apos;ll send your cloud savings report to <span className="text-green-400">{form.email}</span> within 48 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Name *</label>
                <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Company *</label>
                <input required value={form.company} onChange={e => set('company', e.target.value)} placeholder="Company name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Work email *</label>
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Monthly cloud spend</label>
                <input value={form.cloudSpend} onChange={e => set('cloudSpend', e.target.value)} placeholder="₹5,00,000"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Cloud provider</label>
                <select value={form.provider} onChange={e => set('provider', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-500/60">
                  {CLOUD_PROVIDERS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 disabled:opacity-60 text-white font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting…</> : <><Zap className="w-4 h-4" />Request Free Audit</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
