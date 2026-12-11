'use client'
import { useState } from 'react'
import { Video, Upload, Sparkles, Play, Download, Loader2, Mic, Film, Wand2, ChevronRight, CheckCircle2, Zap, Globe, Clock } from 'lucide-react'

const FEATURES = [
  { icon: <Film className="w-5 h-5" />, title: 'AI Video Generation', desc: 'Generate professional videos from text prompts in seconds using state-of-the-art AI models.', color: 'from-purple-600 to-violet-600' },
  { icon: <Mic className="w-5 h-5" />, title: 'AI Dubbing', desc: 'Dub your videos into 50+ languages while preserving the original voice tone and emotion.', color: 'from-pink-600 to-rose-600' },
  { icon: <Wand2 className="w-5 h-5" />, title: 'Lip Sync', desc: 'Sync lips perfectly to any audio track — ideal for dubbed content and avatar videos.', color: 'from-orange-500 to-amber-500' },
  { icon: <Globe className="w-5 h-5" />, title: 'Text to Speech', desc: 'Convert scripts to natural-sounding voiceovers in 50+ languages with 500+ voices.', color: 'from-sky-600 to-blue-600' },
  { icon: <Zap className="w-5 h-5" />, title: 'Face Swap', desc: 'Swap faces in videos seamlessly with AI-powered deepfake detection-resistant technology.', color: 'from-green-600 to-emerald-600' },
  { icon: <Clock className="w-5 h-5" />, title: 'Video CMS', desc: 'Manage your entire video content catalogue — upload, organise, tag and publish at scale.', color: 'from-indigo-600 to-purple-600' },
]

const STEPS = [
  { step: '01', title: 'Upload or describe', desc: 'Upload your video/image or type a text prompt to generate from scratch.' },
  { step: '02', title: 'Choose AI tool', desc: 'Select from dubbing, lip-sync, face swap, TTS or text-to-video generation.' },
  { step: '03', title: 'Configure settings', desc: 'Pick language, voice, style, resolution and output format.' },
  { step: '04', title: 'Download & publish', desc: 'Get your processed video in minutes. Download or push directly to your CMS.' },
]

const DEMO_JOBS = [
  { name: 'Product Demo — Hindi Dub', status: 'done',       duration: '1:42', tool: 'AI Dubbing' },
  { name: 'CEO Avatar — Lip Sync',    status: 'processing', duration: '0:58', tool: 'Lip Sync'   },
  { name: 'Ad Creative — TTS',        status: 'done',       duration: '0:30', tool: 'Text to Speech' },
  { name: 'Promo Reel — Generated',   status: 'queued',     duration: '—',    tool: 'Text to Video'  },
]

export default function VideoStudioPage() {
  const [activeTab, setActiveTab] = useState<'generate' | 'dub' | 'lipsync' | 'tts'>('generate')
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 2200)
  }

  const tabs = [
    { id: 'generate', label: 'Text → Video', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'dub',      label: 'AI Dubbing',   icon: <Mic className="w-4 h-4" /> },
    { id: 'lipsync',  label: 'Lip Sync',     icon: <Film className="w-4 h-4" /> },
    { id: 'tts',      label: 'Text to Speech', icon: <Globe className="w-4 h-4" /> },
  ] as const

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(236,72,153,0.25),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold mb-6">
            <Video className="w-3.5 h-3.5" /> apkaAI Video Studio
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            AI-Powered Video Creation <br />
            <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              Dub · Sync · Generate
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            Professional AI dubbing, lip-sync, face swap, text-to-speech and video generation — all in one studio. Create world-class video content in minutes.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#studio" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white font-semibold transition-all shadow-lg shadow-pink-900/30">
              <Sparkles className="w-4 h-4" /> Launch Studio
            </a>
            <a href="#features" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              View Features <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Everything you need to create</h2>
        <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">Six AI-powered tools in one platform — built for media companies, content creators and enterprises.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05] transition-all p-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                {f.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="studio" className="max-w-4xl mx-auto px-4 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-white/10 overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => { setActiveTab(t.id); setSubmitted(false); setPrompt('') }}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                  activeTab === t.id
                    ? 'border-pink-500 text-pink-400 bg-pink-500/5'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}>
                {t.icon}{t.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Job queued successfully!</h3>
                <p className="text-slate-400 text-sm mb-6">Your video is being processed. You'll receive an email when it's ready.</p>
                <button onClick={() => { setSubmitted(false); setPrompt('') }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-sm transition-all">
                  <Sparkles className="w-4 h-4" /> Create another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {activeTab === 'generate' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Video prompt *</label>
                      <textarea rows={4} value={prompt} onChange={e => setPrompt(e.target.value)} required
                        placeholder="e.g. A cinematic product reveal of a sleek smartphone on a dark background, with dramatic lighting and smooth camera rotation..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/60 resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Duration</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>5 seconds</option><option>10 seconds</option><option>15 seconds</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Resolution</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>720p</option><option>1080p</option><option>4K</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {activeTab === 'dub' && (
                  <>
                    <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-pink-500/40 transition-all p-8 text-center cursor-pointer">
                      <Upload className="w-8 h-8 text-slate-500 mx-auto mb-3" />
                      <p className="text-sm text-slate-400">Drop your video file here or <span className="text-pink-400 underline">browse</span></p>
                      <p className="text-xs text-slate-600 mt-1">MP4, MOV, AVI up to 2GB</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Source language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>English</option><option>Hindi</option><option>Auto-detect</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Target language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>Hindi</option><option>Tamil</option><option>Telugu</option><option>Spanish</option><option>French</option><option>German</option>
                        </select>
                      </div>
                    </div>
                    <textarea rows={2} value={prompt} onChange={e => setPrompt(e.target.value)}
                      placeholder="Additional instructions (optional)..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/60 resize-none" />
                  </>
                )}
                {activeTab === 'lipsync' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-pink-500/40 transition-all p-6 text-center cursor-pointer">
                        <Film className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                        <p className="text-xs text-slate-400">Upload video</p>
                      </div>
                      <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-pink-500/40 transition-all p-6 text-center cursor-pointer">
                        <Mic className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                        <p className="text-xs text-slate-400">Upload audio</p>
                      </div>
                    </div>
                    <textarea rows={2} value={prompt} onChange={e => setPrompt(e.target.value)}
                      placeholder="Or paste a script and we'll generate the audio for you..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/60 resize-none" />
                  </>
                )}
                {activeTab === 'tts' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Script / text *</label>
                      <textarea rows={5} value={prompt} onChange={e => setPrompt(e.target.value)} required
                        placeholder="Paste the script you want converted to speech..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/60 resize-none" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>English (US)</option><option>Hindi</option><option>Tamil</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Voice</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>Aria (Female)</option><option>Ryan (Male)</option><option>Priya (Female)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Speed</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500/60">
                          <option>1x</option><option>1.25x</option><option>0.9x</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                <button type="submit" disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 disabled:opacity-60 text-white font-semibold transition-all shadow-lg shadow-pink-900/20">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Processing…</> : <><Sparkles className="w-4 h-4" />Generate</>}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Recent jobs */}
        <div className="mt-8">
          <h3 className="text-white font-semibold mb-4">Recent jobs</h3>
          <div className="space-y-3">
            {DEMO_JOBS.map((job) => (
              <div key={job.name} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  job.status === 'done' ? 'bg-green-400' : job.status === 'processing' ? 'bg-yellow-400 animate-pulse' : 'bg-slate-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{job.name}</p>
                  <p className="text-xs text-slate-500">{job.tool} · {job.duration}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  job.status === 'done'       ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                  job.status === 'processing' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                  'bg-white/5 text-slate-500 border border-white/10'
                }`}>{job.status}</span>
                {job.status === 'done' && (
                  <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                    <Download className="w-4 h-4" />
                  </button>
                )}
                {job.status === 'done' && (
                  <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                    <Play className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white/[0.02] border-t border-white/5 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-600 to-violet-600 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-pink-900/30">
                  {s.step}
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
