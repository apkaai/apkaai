'use client'
import { useState } from 'react'
import { Megaphone, Target, TrendingUp, Users, CheckCircle2, Mail, Phone, Building2, ChevronRight, Zap, Globe, BarChart3, Loader2 } from 'lucide-react'

const AD_PACKAGES = [
  {
    name: 'Starter',
    price: '₹4,999',
    period: '/month',
    color: 'border-slate-700 bg-white/[0.03]',
    badge: '',
    features: ['Featured listing on 1 category page', 'Tool badge — "Sponsored"', '5,000 impressions/month', 'Click tracking dashboard', 'Email support'],
  },
  {
    name: 'Growth',
    price: '₹14,999',
    period: '/month',
    color: 'border-yellow-500/40 bg-yellow-500/5',
    badge: 'Most Popular',
    features: ['Homepage banner placement', 'Featured in 3 category pages', '25,000 impressions/month', 'Priority listing in search', 'Real-time analytics', 'Dedicated account manager'],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    color: 'border-red-500/30 bg-red-500/5',
    badge: 'Best ROI',
    features: ['Full homepage takeover option', 'Newsletter sponsorship (40k subscribers)', 'All category placements', 'Custom landing page on apkaai.com', 'API integration support', 'Weekly performance reports', 'SLA guarantee'],
  },
]

const STATS = [
  { label: 'Monthly Active Users', value: '2.8L+', icon: <Users className="w-5 h-5" /> },
  { label: 'AI Tools Listed', value: '107+', icon: <Zap className="w-5 h-5" /> },
  { label: 'Countries Reached', value: '45+', icon: <Globe className="w-5 h-5" /> },
  { label: 'Avg. Session Duration', value: '4.2 min', icon: <BarChart3 className="w-5 h-5" /> },
]

export default function AdvertisePage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', package: 'Growth', message: '' })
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
            <Megaphone className="w-3.5 h-3.5" /> Advertise on apkaAI
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Reach India&apos;s Largest<br />
            <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">AI Tools Audience</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            2.8 lakh monthly users actively searching for AI tools. Put your product in front of decision-makers, developers and founders.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {STATS.map(s => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                <div className="text-yellow-400 flex justify-center mb-2">{s.icon}</div>
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Advertising Packages</h2>
        <p className="text-slate-400 text-center mb-10">Choose the plan that fits your growth goals.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {AD_PACKAGES.map(p => (
            <div key={p.name} className={`rounded-2xl border p-6 relative ${p.color}`}>
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black text-xs font-bold">
                  {p.badge}
                </span>
              )}
              <h3 className="text-white font-bold text-xl mb-1">{p.name}</h3>
              <div className="flex items-end gap-1 mb-5">
                <span className="text-3xl font-extrabold text-yellow-400">{p.price}</span>
                <span className="text-slate-500 text-sm mb-1">{p.period}</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => { setForm(f => ({ ...f, package: p.name })); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  p.badge === 'Most Popular'
                    ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black'
                    : 'border border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
                }`}>
                Get Started <ChevronRight className="w-4 h-4 inline" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why advertise */}
      <section className="bg-white/[0.02] border-y border-white/5 py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Why advertise on apkaAI?</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: <Target className="w-6 h-6" />, title: 'Laser-targeted audience', desc: 'Every visitor is actively looking for AI tools — not casual browsers. Your ad reaches buyers with purchase intent.' },
              { icon: <TrendingUp className="w-6 h-6" />, title: 'Growing 40% MoM', desc: 'apkaAI is India\'s fastest-growing AI marketplace. Early advertisers benefit from compounding brand recall.' },
              { icon: <BarChart3 className="w-6 h-6" />, title: 'Real-time ROI tracking', desc: 'Track impressions, clicks and conversions in real time from your advertiser dashboard.' },
            ].map(w => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="w-11 h-11 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-4">{w.icon}</div>
                <h3 className="text-white font-semibold mb-2">{w.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Get in touch</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Our team will get back within 24 hours with a custom proposal.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Enquiry received!</h3>
            <p className="text-slate-400">We&apos;ll send you a custom proposal within 24 hours at <span className="text-green-400">{form.email}</span>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Your name *</label>
                <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Smith"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Company *</label>
                <input required value={form.company} onChange={e => set('company', e.target.value)} placeholder="Acme AI"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block"><Mail className="w-3 h-3 inline mr-1" />Work email *</label>
                <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block"><Phone className="w-3 h-3 inline mr-1" />Phone</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Package interested in</label>
              <select value={form.package} onChange={e => set('package', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-500/60">
                <option>Starter</option><option>Growth</option><option>Enterprise</option><option>Custom</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Message</label>
              <textarea rows={3} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Tell us about your product and advertising goals..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60 resize-none" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-60 text-black font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Megaphone className="w-4 h-4" />Send Advertising Enquiry</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
