'use client'
import { useState } from 'react'
import { FileText, Sparkles, Upload, Download, Loader2, CheckCircle2, Brain, Zap, Shield, ChevronRight, BookOpen, GraduationCap, PenTool } from 'lucide-react'

const USE_CASES = [
  { icon: <GraduationCap className="w-5 h-5" />, title: 'Exam Answer Sheets',    desc: 'Auto-grade subjective and objective answer sheets with AI — saves 80% evaluation time.', color: 'from-purple-600 to-violet-600' },
  { icon: <PenTool className="w-5 h-5" />,       title: 'Assignment Evaluation', desc: 'Evaluate written assignments with detailed rubric-based feedback for each student.', color: 'from-blue-600 to-cyan-600' },
  { icon: <BookOpen className="w-5 h-5" />,      title: 'Quiz & Test Grading',   desc: 'Upload MCQ / short-answer tests and get instant scores with explanation per question.', color: 'from-green-600 to-emerald-600' },
  { icon: <Brain className="w-5 h-5" />,         title: 'AI Feedback Engine',    desc: 'Provide personalised improvement suggestions to each student based on their answers.', color: 'from-orange-500 to-amber-500' },
]

const STEPS = [
  { n: '01', title: 'Upload answer sheet', desc: 'Upload PDF, image or typed text of the answer sheet.' },
  { n: '02', title: 'Set marking scheme', desc: 'Upload the answer key / rubric or let AI generate one.' },
  { n: '03', title: 'AI evaluates',        desc: 'Our AI reads, understands and grades each answer.' },
  { n: '04', title: 'Download results',    desc: 'Get detailed marks, feedback and improvement tips per student.' },
]

const SAMPLE_RESULT = `✅ Question 1 (10/10): Excellent answer. Covered all key points — definition, formula, and real-world example.

⚠️  Question 2 (6/10): Partially correct. You identified the main concept but missed the edge case around negative values. 
Tip: Review section 4.2 of the textbook.

❌ Question 3 (2/10): Incorrect approach. The question asked for time complexity, not space complexity.
Correct answer: O(n log n) using merge sort.

📊 Total: 18/30 (60%) — Grade: C+
📈 Improvement areas: Complexity analysis, edge case handling`

export default function AnswerSheetPlatformPage() {
  const [loading, setLoading]     = useState(false)
  const [result, setResult]       = useState('')
  const [text, setText]           = useState('')
  const [subject, setSubject]     = useState('Mathematics')

  function handleEvaluate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setResult('')
    setTimeout(() => { setLoading(false); setResult(SAMPLE_RESULT) }, 2500)
  }

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(139,92,246,0.25),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-6">
            <FileText className="w-3.5 h-3.5" /> Answer Sheet Platform
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            AI-Powered Answer Sheet <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Evaluation Platform
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            Grade exam papers, assignments and tests 10x faster with AI. Get detailed per-question feedback, marks, and improvement suggestions automatically.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#evaluate" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold transition-all shadow-lg shadow-purple-900/30">
              <Sparkles className="w-4 h-4" /> Try it free
            </a>
            <a href="#usecases" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              See use cases <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-yellow-400" /> Results in 30 seconds</span>
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-green-400" /> FERPA compliant</span>
            <span className="flex items-center gap-1.5"><Brain className="w-4 h-4 text-purple-400" /> Powered by AWS Bedrock</span>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section id="usecases" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl font-bold text-white text-center mb-3">Built for every evaluation need</h2>
        <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">From school exams to university assignments — the AI understands context, not just keywords.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {USE_CASES.map((u) => (
            <div key={u.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition-all p-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${u.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                {u.icon}
              </div>
              <h3 className="text-white font-semibold mb-2 text-sm">{u.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live evaluator */}
      <section id="evaluate" className="max-w-4xl mx-auto px-4 pb-20">
        <div className="rounded-2xl border border-purple-500/20 bg-white/[0.03] overflow-hidden">
          <div className="border-b border-white/10 px-6 py-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold">Live Evaluator</h3>
              <p className="text-xs text-slate-500">Paste an answer below and get instant AI grading</p>
            </div>
          </div>

          <form onSubmit={handleEvaluate} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Subject</label>
                <select value={subject} onChange={e => setSubject(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60">
                  <option>Mathematics</option><option>Physics</option><option>Chemistry</option>
                  <option>Biology</option><option>History</option><option>Computer Science</option><option>English</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Total marks</label>
                <input type="number" defaultValue={30} min={1}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60" />
              </div>
            </div>

            {/* Upload or type */}
            <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-purple-500/40 transition-all p-4 text-center cursor-pointer mb-2">
              <Upload className="w-6 h-6 text-slate-500 mx-auto mb-1" />
              <p className="text-xs text-slate-400">Upload PDF / image, or type below</p>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Answer text *</label>
              <textarea rows={6} required value={text} onChange={e => setText(e.target.value)}
                placeholder={'Q1. The quadratic formula is x = (-b ± √(b²-4ac)) / 2a. It is used to find the roots of a quadratic equation ax²+bx+c=0.\n\nQ2. Time complexity of merge sort is O(n log n) because...\n\nQ3. ...'}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/60 resize-none" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 disabled:opacity-60 text-white font-semibold transition-all">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Evaluating with AI…</> : <><Sparkles className="w-4 h-4" />Evaluate Answer Sheet</>}
            </button>
          </form>

          {/* Result */}
          {result && (
            <div className="border-t border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <h4 className="text-white font-semibold">Evaluation complete</h4>
                </div>
                <button onClick={() => navigator.clipboard.writeText(result)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-400 hover:text-white hover:border-white/20 transition-all">
                  <Download className="w-3.5 h-3.5" /> Export report
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed bg-white/[0.03] rounded-xl p-4 border border-white/10 font-sans">
                {result}
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white/[0.02] border-t border-white/5 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-12">How it works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-purple-900/30">
                  {s.n}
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
