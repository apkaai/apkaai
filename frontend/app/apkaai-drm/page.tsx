'use client'
import { useState } from 'react'
import { Shield, Lock, Video, Upload, CheckCircle2, Loader2, Zap, Globe, Eye, AlertTriangle, Key, Film, ChevronRight, Copy, Check } from 'lucide-react'

const FEATURES = [
  { icon: <Lock className="w-5 h-5" />,   title: 'Widevine DRM',       desc: 'Google Widevine L1/L3 — protects content on Android, Chrome and all major browsers.', color: 'from-blue-600 to-cyan-600' },
  { icon: <Shield className="w-5 h-5" />, title: 'FairPlay DRM',       desc: 'Apple FairPlay — protects content on iOS, macOS, Safari and Apple TV.', color: 'from-slate-600 to-slate-500' },
  { icon: <Eye className="w-5 h-5" />,    title: 'Screen recording block', desc: 'Blocks screen recording and screen capture on supported platforms automatically.', color: 'from-red-600 to-rose-600' },
  { icon: <Key className="w-5 h-5" />,    title: 'Token-based access',  desc: 'Time-limited, user-specific playback tokens. No token = no playback. Zero sharing.', color: 'from-yellow-600 to-amber-600' },
  { icon: <Globe className="w-5 h-5" />,  title: 'Geo-restriction',     desc: 'Restrict playback to specific countries, IPs or domains. Full geo-fencing control.', color: 'from-green-600 to-emerald-600' },
  { icon: <Film className="w-5 h-5" />,   title: 'Adaptive streaming',  desc: 'HLS + MPEG-DASH with ABR. Auto-adjusts quality to viewer\'s bandwidth — 240p to 4K.', color: 'from-purple-600 to-violet-600' },
]

const STEPS = [
  { n: '01', title: 'Upload video', desc: 'Upload your video file (MP4, MOV up to 10GB) via our dashboard or API.' },
  { n: '02', title: 'Auto-transcode', desc: 'We transcode to HLS/DASH with multiple quality levels automatically.' },
  { n: '03', title: 'DRM applied', desc: 'Widevine + FairPlay DRM keys are generated and applied to your content.' },
  { n: '04', title: 'Embed & play', desc: 'Get a DRM-secured embed code. Viewers need a valid token to watch.' },
]

const PLANS = [
  { name: 'Starter', price: '₹2,999/mo', storage: '100 GB', bandwidth: '500 GB', drm: true, screens: '2 screens', support: 'Email' },
  { name: 'Growth', price: '₹7,999/mo', storage: '500 GB', bandwidth: '2 TB', drm: true, screens: '3 screens', support: 'Priority', popular: true },
  { name: 'Enterprise', price: 'Custom', storage: 'Unlimited', bandwidth: 'Unlimited', drm: true, screens: 'Custom', support: '24/7 SLA' },
]

const SAMPLE_EMBED = `<div style="position:relative;padding-bottom:56.25%;height:0;">
  <iframe
    src="https://player.apkaai.com/v1/?token=YOUR_TOKEN&videoId=YOUR_VIDEO_ID"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    allowFullScreen
    allow="encrypted-media"
  ></iframe>
</div>`

export default function ApkaAIDRMPage() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', useCase: '', videos: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  function copyEmbed() {
    navigator.clipboard.writeText(SAMPLE_EMBED)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,58,237,0.2),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-5">
            <Shield className="w-3.5 h-3.5" /> apkaAI DRM — Enterprise Video Protection
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Protect Your Video Content<br />
            <span className="bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">
              with Multi-DRM Technology
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Widevine + FairPlay DRM, screen recording block, geo-restriction and adaptive streaming — built for OTT platforms, e-learning and enterprise video.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#plans" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 text-white font-bold transition-all shadow-lg shadow-purple-900/30">
              <Shield className="w-4 h-4" /> Get Started Free
            </a>
            <a href="#embed" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              View Embed Code <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-purple-400" /> Widevine L1/L3</span>
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-purple-400" /> FairPlay DRM</span>
            <span className="flex items-center gap-1.5"><Eye className="w-4 h-4 text-purple-400" /> Screen record block</span>
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-purple-400" /> 4K adaptive streaming</span>
          </div>
        </div>
      </section>

      {/* Warning banner */}
      <div className="bg-red-500/5 border-y border-red-500/20 py-4 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-sm text-slate-300">
            <span className="text-red-400 font-semibold">Video piracy costs Indian OTT industry ₹20,000 crore/year.</span>
            {' '}apkaAI DRM is the fastest way to protect your content without slowing down your viewers.
          </p>
        </div>
      </div>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Complete DRM protection stack</h2>
        <p className="text-slate-400 text-center mb-10">Everything you need to prevent piracy and control distribution.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/20 transition-all p-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                {f.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white/[0.02] border-y border-white/5 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(s => (
              <div key={s.n} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-700 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-purple-900/30">
                  {s.n}
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embed code */}
      <section id="embed" className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white text-center mb-2">DRM-secured embed code</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Drop this into any webpage. The player enforces DRM automatically.</p>
        <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <span className="text-xs text-slate-500 font-mono">embed.html</span>
            <button onClick={copyEmbed}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-400 hover:text-white hover:border-white/20 transition-all">
              {copied ? <><Check className="w-3.5 h-3.5 text-green-400" />Copied</> : <><Copy className="w-3.5 h-3.5" />Copy code</>}
            </button>
          </div>
          <pre className="p-4 text-xs text-green-400 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {SAMPLE_EMBED}
          </pre>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Simple pricing</h2>
        <p className="text-slate-400 text-center mb-10">All plans include Widevine + FairPlay DRM, screen record block and 24/7 monitoring.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(p => (
            <div key={p.name} className={`rounded-2xl border p-6 relative ${p.popular ? 'border-purple-500/40 bg-purple-500/5' : 'border-white/10 bg-white/[0.03]'}`}>
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-violet-700 text-white text-xs font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="text-white font-bold text-xl mb-1">{p.name}</h3>
              <p className="text-2xl font-extrabold text-purple-400 mb-5">{p.price}</p>
              <ul className="space-y-2.5 mb-6 text-sm text-slate-300">
                {[
                  `Storage: ${p.storage}`,
                  `Bandwidth: ${p.bandwidth}`,
                  `Widevine + FairPlay DRM ✅`,
                  `Concurrent screens: ${p.screens}`,
                  `Support: ${p.support}`,
                ].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  p.popular
                    ? 'bg-gradient-to-r from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 text-white'
                    : 'border border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
                }`}>
                {p.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Start protecting your content</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Get a free 14-day trial. No credit card required.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">You&apos;re on the list!</h3>
            <p className="text-slate-400">We&apos;ll send your DRM trial access to <span className="text-green-400">{form.email}</span> within 2 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Name *</label>
                <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Company *</label>
                <input required value={form.company} onChange={e => set('company', e.target.value)} placeholder="Company"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Work email *</label>
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Use case</label>
                <select value={form.useCase} onChange={e => set('useCase', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60">
                  <option value="">Select...</option>
                  <option>E-learning / EdTech</option><option>OTT Platform</option><option>Corporate Training</option>
                  <option>Media & Entertainment</option><option>Live Streaming</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Videos/month</label>
                <input value={form.videos} onChange={e => set('videos', e.target.value)} placeholder="e.g. 100"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 disabled:opacity-60 text-white font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting…</> : <><Shield className="w-4 h-4" />Start Free 14-Day Trial</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
