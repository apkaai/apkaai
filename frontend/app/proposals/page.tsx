'use client'
import { useState } from 'react'
import { FileText, Sparkles, Download, Copy, Check, Loader2, ChevronRight, Building2, User, Target, DollarSign, Calendar, CheckCircle2 } from 'lucide-react'

const TEMPLATES = [
  { id: 'saas',       label: 'SaaS Product',       icon: '💻', desc: 'Software subscription proposal with pricing tiers and ROI.' },
  { id: 'consulting', label: 'Consulting Services', icon: '🎯', desc: 'Professional services proposal with scope, timeline and fees.' },
  { id: 'agency',     label: 'Agency / Creative',   icon: '🎨', desc: 'Creative agency proposal with portfolio, process and costs.' },
  { id: 'enterprise', label: 'Enterprise Deal',     icon: '🏢', desc: 'Large-scale enterprise proposal with security, SLA and terms.' },
  { id: 'ai',         label: 'AI Integration',      icon: '🤖', desc: 'AI tools / automation proposal with use cases and pricing.' },
  { id: 'custom',     label: 'Custom',              icon: '✨', desc: 'Build your own proposal from scratch with AI assistance.' },
]

const SAMPLE_PROPOSAL = `# Proposal: AI-Powered Customer Support Automation

**Prepared for:** Acme Corp  
**Prepared by:** apkaAI Solutions  
**Date:** December 2026  
**Valid until:** January 31, 2027

---

## Executive Summary

We propose deploying an AI-powered customer support automation platform that reduces support ticket volume by 60% and improves first-response time from 4 hours to under 2 minutes.

## Problem Statement

Acme Corp currently handles 2,400 support tickets/month with a team of 8 agents. Average resolution time is 6 hours, with customer satisfaction at 3.2/5.

## Our Solution

**apkaAI Support Suite** combines:
- 🤖 AI chatbot trained on your product docs (handles 60% of queries automatically)
- ⚡ Smart ticket routing to the right agent
- 📊 Real-time analytics dashboard
- 🔗 Native integrations: Zendesk, Freshdesk, Slack

## Investment

| Package    | Monthly | Annual (save 20%) |
|------------|---------|-------------------|
| Starter    | ₹15,000 | ₹1,44,000         |
| Growth     | ₹35,000 | ₹3,36,000         |
| Enterprise | Custom  | Custom            |

## Timeline

- **Week 1–2:** Setup & AI training  
- **Week 3:** Integration & testing  
- **Week 4:** Go-live & team training  

## Why apkaAI?

✅ 200+ enterprise deployments  
✅ 99.9% uptime SLA  
✅ GDPR & SOC 2 compliant  
✅ Dedicated support manager  

---

*Ready to get started? Reply to accept this proposal or book a call.*`

export default function ProposalsPage() {
  const [step, setStep]           = useState<'template' | 'form' | 'preview'>('template')
  const [template, setTemplate]   = useState('')
  const [loading, setLoading]     = useState(false)
  const [copied, setCopied]       = useState(false)
  const [form, setForm]           = useState({
    clientName: '', clientCompany: '', yourName: '', yourCompany: '',
    projectTitle: '', budget: '', timeline: '', keyPoints: '',
  })

  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  function handleTemplateSelect(id: string) { setTemplate(id); setStep('form') }

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setStep('preview') }, 2500)
  }

  function handleCopy() {
    navigator.clipboard.writeText(SAMPLE_PROPOSAL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(6,182,212,0.2),transparent)]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-5">
            <FileText className="w-3.5 h-3.5" /> AI Proposal Generator
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Win more deals with <br />
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">AI-crafted proposals</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Generate professional, personalised business proposals in under 2 minutes. 6 industry templates, fully editable.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          {(['template', 'form', 'preview'] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                step === s ? 'bg-cyan-600 border-cyan-500 text-white' :
                i < ['template','form','preview'].indexOf(step) ? 'bg-green-600 border-green-500 text-white' :
                'bg-white/5 border-white/15 text-slate-500'
              }`}>
                {i < ['template','form','preview'].indexOf(step) ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <span className={`text-sm font-medium hidden sm:block ${step === s ? 'text-white' : 'text-slate-500'}`}>
                {s === 'template' ? 'Choose template' : s === 'form' ? 'Fill details' : 'Your proposal'}
              </span>
              {i < 2 && <ChevronRight className="w-4 h-4 text-slate-600" />}
            </div>
          ))}
        </div>

        {/* Step 1 — Templates */}
        {step === 'template' && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6 text-center">Choose a template</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEMPLATES.map((t) => (
                <button key={t.id} onClick={() => handleTemplateSelect(t.id)}
                  className="group text-left rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-500/40 hover:bg-white/[0.06] transition-all p-5">
                  <div className="text-3xl mb-3">{t.icon}</div>
                  <h3 className="text-white font-semibold mb-1">{t.label}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{t.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-cyan-400 text-xs font-medium group-hover:gap-2 transition-all">
                    Use template <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Form */}
        {step === 'form' && (
          <form onSubmit={handleGenerate} className="card rounded-2xl border border-white/10 bg-white/[0.03] p-8 space-y-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-white">Fill in the details</h2>
              <button type="button" onClick={() => setStep('template')} className="text-xs text-slate-500 hover:text-slate-300">← Back</button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><Building2 className="w-3 h-3" /> Client company *</label>
                <input required value={form.clientCompany} onChange={e => set('clientCompany', e.target.value)}
                  placeholder="Acme Corp" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><User className="w-3 h-3" /> Client name *</label>
                <input required value={form.clientName} onChange={e => set('clientName', e.target.value)}
                  placeholder="John Smith" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><User className="w-3 h-3" /> Your name *</label>
                <input required value={form.yourName} onChange={e => set('yourName', e.target.value)}
                  placeholder="Your name" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><Building2 className="w-3 h-3" /> Your company *</label>
                <input required value={form.yourCompany} onChange={e => set('yourCompany', e.target.value)}
                  placeholder="Your company" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><Target className="w-3 h-3" /> Project / proposal title *</label>
              <input required value={form.projectTitle} onChange={e => set('projectTitle', e.target.value)}
                placeholder="e.g. AI Customer Support Automation for Acme Corp"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><DollarSign className="w-3 h-3" /> Budget range</label>
                <input value={form.budget} onChange={e => set('budget', e.target.value)}
                  placeholder="e.g. ₹2–5 lakhs" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> Timeline</label>
                <input value={form.timeline} onChange={e => set('timeline', e.target.value)}
                  placeholder="e.g. 4 weeks" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60" />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1">Key points / USPs (one per line)</label>
              <textarea rows={3} value={form.keyPoints} onChange={e => set('keyPoints', e.target.value)}
                placeholder={'200+ enterprise clients\n99.9% uptime SLA\nGDPR compliant'}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 resize-none" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-60 text-white font-semibold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Generating proposal…</> : <><Sparkles className="w-4 h-4" />Generate Proposal</>}
            </button>
          </form>
        )}

        {/* Step 3 — Preview */}
        {step === 'preview' && (
          <div>
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </div>
                <h2 className="text-xl font-bold text-white">Proposal ready!</h2>
              </div>
              <div className="flex gap-2">
                <button onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 hover:border-white/30 text-sm text-slate-300 hover:text-white transition-all">
                  {copied ? <><Check className="w-3.5 h-3.5 text-green-400" />Copied</> : <><Copy className="w-3.5 h-3.5" />Copy</>}
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white text-sm font-semibold transition-all">
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">{SAMPLE_PROPOSAL}</pre>
            </div>
            <button onClick={() => setStep('template')}
              className="mt-6 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm transition-all">
              <ChevronRight className="w-4 h-4 rotate-180" /> Create another proposal
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
