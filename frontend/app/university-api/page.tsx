'use client'
import { useState } from 'react'
import { Code2, Key, Zap, Shield, FileText, Copy, Check, ChevronRight, CheckCircle2, Loader2, Globe, BarChart3 } from 'lucide-react'

const ENDPOINTS = [
  { method: 'POST', path: '/api/v1/evaluate', desc: 'Submit answer sheet for AI evaluation', auth: true },
  { method: 'GET',  path: '/api/v1/results/{id}', desc: 'Get evaluation results by submission ID', auth: true },
  { method: 'POST', path: '/api/v1/batch', desc: 'Submit multiple answer sheets in one request', auth: true },
  { method: 'GET',  path: '/api/v1/students', desc: 'List students and their performance data', auth: true },
  { method: 'POST', path: '/api/v1/rubric', desc: 'Create or update marking rubric / answer key', auth: true },
  { method: 'GET',  path: '/api/v1/analytics', desc: 'Fetch class-level performance analytics', auth: true },
]

const SAMPLE_REQUEST = `curl -X POST https://api.apkaai.com/university/v1/evaluate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "studentId": "STU_12345",
    "subject": "Mathematics",
    "answers": [
      { "questionId": "Q1", "text": "The quadratic formula is x = (-b ± √(b²-4ac)) / 2a" },
      { "questionId": "Q2", "text": "Time complexity of merge sort is O(n log n)" }
    ],
    "rubricId": "RUB_MATH_2026"
  }'`

const SAMPLE_RESPONSE = `{
  "submissionId": "EVL_789xyz",
  "status": "completed",
  "totalScore": 18,
  "maxScore": 20,
  "percentage": 90,
  "grade": "A",
  "results": [
    {
      "questionId": "Q1",
      "score": 10,
      "maxScore": 10,
      "feedback": "Excellent. All key components covered correctly.",
      "confidence": 0.97
    },
    {
      "questionId": "Q2",
      "score": 8,
      "maxScore": 10,
      "feedback": "Correct but missed space complexity explanation.",
      "confidence": 0.91
    }
  ],
  "processingTime": "1.2s"
}`

export default function UniversityAPIPage() {
  const [copiedReq, setCopiedReq] = useState(false)
  const [copiedRes, setCopiedRes] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', university: '', useCase: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [apiKey, setApiKey] = useState('')
  function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })) }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setApiKey('apkaai_univ_' + Math.random().toString(36).slice(2, 18))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.15),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-5">
            <Code2 className="w-3.5 h-3.5" /> University API — Developer Docs
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Integrate AI Evaluation<br />
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">into Your LMS via API</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            REST API to integrate apkaAI answer evaluation, grading and analytics directly into your existing LMS, ERP or student portal.
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm text-slate-400 mb-8">
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-green-400" /> &lt;2s response time</span>
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-green-400" /> HTTPS + Bearer auth</span>
            <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-green-400" /> JSON / REST</span>
            <span className="flex items-center gap-1.5"><BarChart3 className="w-4 h-4 text-green-400" /> 99.9% uptime SLA</span>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#getkey" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold transition-all shadow-lg">
              <Key className="w-4 h-4" /> Get API Key
            </a>
            <a href="#endpoints" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              View Endpoints <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section id="endpoints" className="max-w-4xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-white mb-2">API Endpoints</h2>
        <p className="text-slate-400 text-sm mb-8">Base URL: <code className="text-green-400 bg-white/5 px-2 py-0.5 rounded">https://api.apkaai.com/university/v1</code></p>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden divide-y divide-white/5">
          {ENDPOINTS.map(ep => (
            <div key={ep.path} className="flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-all">
              <span className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold font-mono ${
                ep.method === 'POST' ? 'bg-green-500/15 text-green-400 border border-green-500/20' : 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
              }`}>{ep.method}</span>
              <code className="text-yellow-400 text-sm font-mono flex-1 min-w-0 truncate">{ep.path}</code>
              <p className="text-slate-400 text-sm hidden md:block">{ep.desc}</p>
              {ep.auth && <span className="flex-shrink-0 text-xs text-slate-500 flex items-center gap-1"><Key className="w-3 h-3" />Auth</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Code examples */}
      <section className="max-w-4xl mx-auto px-4 pb-14">
        <h2 className="text-2xl font-bold text-white mb-8">Code examples</h2>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <span className="text-xs text-slate-500 font-mono">Request</span>
              <button onClick={() => { navigator.clipboard.writeText(SAMPLE_REQUEST); setCopiedReq(true); setTimeout(() => setCopiedReq(false), 2000) }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-all">
                {copiedReq ? <><Check className="w-3 h-3 text-green-400" />Copied</> : <><Copy className="w-3 h-3" />Copy</>}
              </button>
            </div>
            <pre className="p-4 text-xs text-green-400 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">{SAMPLE_REQUEST}</pre>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <span className="text-xs text-slate-500 font-mono">Response</span>
              <button onClick={() => { navigator.clipboard.writeText(SAMPLE_RESPONSE); setCopiedRes(true); setTimeout(() => setCopiedRes(false), 2000) }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-all">
                {copiedRes ? <><Check className="w-3 h-3 text-green-400" />Copied</> : <><Copy className="w-3 h-3" />Copy</>}
              </button>
            </div>
            <pre className="p-4 text-xs text-cyan-400 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">{SAMPLE_RESPONSE}</pre>
          </div>
        </div>
      </section>

      {/* Get API key */}
      <section id="getkey" className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Get your API key</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Free tier: 1,000 evaluations/month. No credit card required.</p>
        {submitted ? (
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-3">Your API key is ready!</h3>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 mb-4">
              <p className="text-xs text-slate-500 mb-1">Your API Key</p>
              <code className="text-green-400 font-mono text-sm break-all">{apiKey}</code>
            </div>
            <p className="text-slate-500 text-xs">Keep this key secret. Do not share or commit to public repos.</p>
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
                <label className="text-xs text-slate-400 mb-1 block">Work email *</label>
                <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@university.edu"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Institution *</label>
              <input required value={form.university} onChange={e => set('university', e.target.value)} placeholder="University / School / EdTech company"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/60" />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Use case</label>
              <select value={form.useCase} onChange={e => set('useCase', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-green-500/60">
                <option value="">Select...</option>
                <option>LMS Integration</option><option>ERP Integration</option><option>Custom Portal</option>
                <option>Mobile App</option><option>Research</option><option>Other</option>
              </select>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 disabled:opacity-60 text-white font-bold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Generating key…</> : <><Key className="w-4 h-4" />Generate Free API Key</>}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
