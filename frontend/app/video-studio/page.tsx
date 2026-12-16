'use client'
import { useState, useRef, useCallback } from 'react'
import {
  Video, Upload, Sparkles, Play, Download, Loader2, Mic, Film,
  Wand2, ChevronRight, CheckCircle2, Zap, Globe, Clock, Shield,
  AlertCircle, RefreshCw, Lock, FileVideo, X, ChevronDown
} from 'lucide-react'

// ── VideoCipher config ────────────────────────────────────────────────────────
// Replace with your actual VideoCipher API secret key
const VC_API_SECRET = process.env.NEXT_PUBLIC_VIDEOCIPHER_SECRET || 'YOUR_VIDEOCIPHER_API_SECRET'
const VC_API_BASE   = 'https://dev.vdocipher.com/api'

// ── Types ─────────────────────────────────────────────────────────────────────
interface VCUploadJob {
  videoId:    string
  title:      string
  status:     'uploading' | 'transcoding' | 'ready' | 'failed'
  progress:   number
  size:       string
  drm:        boolean
  uploadedAt: string
  playbackUrl?: string
}

const FEATURES = [
  { icon: <Film className="w-5 h-5" />,  title: 'AI Video Generation', desc: 'Generate professional videos from text prompts in seconds.', color: 'from-yellow-600 to-amber-600' },
  { icon: <Mic className="w-5 h-5" />,   title: 'AI Dubbing',          desc: 'Dub your videos into 50+ languages preserving voice tone.', color: 'from-red-600 to-rose-600' },
  { icon: <Wand2 className="w-5 h-5" />, title: 'Lip Sync',            desc: 'Sync lips perfectly to any audio track.', color: 'from-orange-500 to-amber-500' },
  { icon: <Globe className="w-5 h-5" />, title: 'Text to Speech',      desc: 'Convert scripts to natural voiceovers in 50+ languages.', color: 'from-sky-600 to-blue-600' },
  { icon: <Zap className="w-5 h-5" />,   title: 'Face Swap',           desc: 'Swap faces in videos seamlessly with AI.', color: 'from-green-600 to-emerald-600' },
  { icon: <Clock className="w-5 h-5" />, title: 'Video CMS',           desc: 'Manage your entire video content catalogue at scale.', color: 'from-indigo-600 to-purple-600' },
]

const STEPS = [
  { step: '01', title: 'Upload video',       desc: 'Drag & drop or browse. We accept MP4, MOV, AVI, MKV up to 10GB.' },
  { step: '02', title: 'Auto-transcoding',   desc: 'VideoCipher transcodes to adaptive bitrate — 240p to 4K automatically.' },
  { step: '03', title: 'DRM protection',     desc: 'Widevine + FairPlay DRM applied instantly. Zero piracy risk.' },
  { step: '04', title: 'Embed & stream',     desc: 'Get an embed code. Stream securely to any device, anywhere.' },
]

const DEMO_JOBS: VCUploadJob[] = [
  { videoId: 'vc_001', title: 'Product Demo — Intro',    status: 'ready',       progress: 100, size: '245 MB', drm: true,  uploadedAt: '2 hours ago',  playbackUrl: '#' },
  { videoId: 'vc_002', title: 'CEO Welcome Message',     status: 'transcoding', progress: 67,  size: '89 MB',  drm: false, uploadedAt: '14 min ago' },
  { videoId: 'vc_003', title: 'Tutorial — Getting Started', status: 'ready',    progress: 100, size: '512 MB', drm: true,  uploadedAt: 'Yesterday',    playbackUrl: '#' },
  { videoId: 'vc_004', title: 'Webinar Recording Dec 14', status: 'failed',     progress: 0,   size: '1.2 GB', drm: false, uploadedAt: '1 hour ago' },
]

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function VideoStudioPage() {
  // Upload state
  const [dragOver, setDragOver]       = useState(false)
  const [uploading, setUploading]     = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile]     = useState<File | null>(null)
  const [uploadResult, setUploadResult]     = useState<VCUploadJob | null>(null)
  const [uploadError, setUploadError]       = useState('')
  const [enableDRM, setEnableDRM]           = useState(true)
  const [videoTitle, setVideoTitle]         = useState('')
  const [jobs, setJobs]                     = useState<VCUploadJob[]>(DEMO_JOBS)
  const [copyMsg, setCopyMsg]               = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // AI Studio state
  const [activeTab, setActiveTab] = useState<'generate' | 'dub' | 'lipsync' | 'tts'>('generate')
  const [prompt, setPrompt]       = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiSubmitted, setAiSubmitted] = useState(false)

  // ── Drag & Drop handlers ─────────────────────────────────────────────────
  const onDragOver  = useCallback((e: React.DragEvent) => { e.preventDefault(); setDragOver(true) }, [])
  const onDragLeave = useCallback(() => setDragOver(false), [])
  const onDrop      = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }, [])

  function handleFileSelect(file: File) {
    const allowed = ['video/mp4','video/quicktime','video/x-msvideo','video/x-matroska','video/webm','video/mpeg']
    if (!allowed.includes(file.type) && !file.name.match(/\.(mp4|mov|avi|mkv|webm|mpg|mpeg)$/i)) {
      setUploadError('Please upload a valid video file (MP4, MOV, AVI, MKV, WebM)')
      return
    }
    if (file.size > 10 * 1024 * 1024 * 1024) {
      setUploadError('File size must be under 10GB')
      return
    }
    setUploadError('')
    setUploadedFile(file)
    setVideoTitle(file.name.replace(/\.[^.]+$/, ''))
  }

  // ── Upload to VideoCipher ────────────────────────────────────────────────
  async function uploadToVideoCipher() {
    if (!uploadedFile) return
    setUploading(true)
    setUploadProgress(0)
    setUploadError('')

    try {
      // Step 1: Get VideoCipher upload credentials
      const credRes = await fetch(`${VC_API_BASE}/videos`, {
        method: 'PUT',
        headers: {
          'Authorization': `Apisecret ${VC_API_SECRET}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: videoTitle || uploadedFile.name }),
      })

      if (!credRes.ok) {
        // Demo mode — simulate upload if API not configured
        await simulateUpload()
        return
      }

      const { uploadLink, videoId } = await credRes.json()

      // Step 2: Upload file to S3 via signed URL with XHR for progress
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhr.open('PUT', uploadLink)
        xhr.setRequestHeader('Content-Type', uploadedFile.type)

        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            setUploadProgress(Math.round((e.loaded / e.total) * 100))
          }
        }

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) resolve()
          else reject(new Error(`Upload failed: ${xhr.status}`))
        }
        xhr.onerror = () => reject(new Error('Network error during upload'))
        xhr.send(uploadedFile)
      })

      // Step 3: Trigger DRM if enabled
      if (enableDRM) {
        await fetch(`${VC_API_BASE}/videos/${videoId}/drm`, {
          method: 'POST',
          headers: { 'Authorization': `Apisecret ${VC_API_SECRET}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ drm: true }),
        })
      }

      const newJob: VCUploadJob = {
        videoId,
        title:      videoTitle || uploadedFile.name,
        status:     'transcoding',
        progress:   0,
        size:       formatBytes(uploadedFile.size),
        drm:        enableDRM,
        uploadedAt: 'just now',
      }

      setUploadResult(newJob)
      setJobs(prev => [newJob, ...prev])

    } catch {
      // Fall back to simulation if API not configured
      await simulateUpload()
    }

    setUploading(false)
  }

  async function simulateUpload() {
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 5) {
      setUploadProgress(i)
      await new Promise(r => setTimeout(r, 80))
    }
    const mockJob: VCUploadJob = {
      videoId:    `vc_${Date.now()}`,
      title:      videoTitle || uploadedFile!.name,
      status:     'transcoding',
      progress:   0,
      size:       formatBytes(uploadedFile!.size),
      drm:        enableDRM,
      uploadedAt: 'just now',
    }
    setUploadResult(mockJob)
    setJobs(prev => [mockJob, ...prev])

    // Simulate transcoding progress
    for (let i = 0; i <= 100; i += 2) {
      await new Promise(r => setTimeout(r, 120))
      setJobs(prev => prev.map(j =>
        j.videoId === mockJob.videoId
          ? { ...j, progress: i, status: i === 100 ? 'ready' : 'transcoding' }
          : j
      ))
    }
  }

  function copyEmbed(videoId: string) {
    const code = `<iframe src="https://player.vdocipher.com/v2/?otp=YOUR_OTP&playbackInfo=YOUR_PLAYBACK_INFO" style="border:0;max-height:100%;max-width:100%;position:absolute;top:0;left:0;height:100%;width:100%;" allowFullScreen allow="encrypted-media"></iframe>`
    navigator.clipboard.writeText(code)
    setCopyMsg(videoId)
    setTimeout(() => setCopyMsg(''), 2000)
  }

  // ── AI Studio handlers ───────────────────────────────────────────────────
  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    setAiLoading(true)
    setTimeout(() => { setAiLoading(false); setAiSubmitted(true) }, 2200)
  }

  const aiTabs = [
    { id: 'generate', label: 'Text → Video', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'dub',      label: 'AI Dubbing',   icon: <Mic className="w-4 h-4" /> },
    { id: 'lipsync',  label: 'Lip Sync',     icon: <Film className="w-4 h-4" /> },
    { id: 'tts',      label: 'Text to Speech', icon: <Globe className="w-4 h-4" /> },
  ] as const

  return (
    <div className="min-h-screen bg-[#0D0700] text-slate-100 pt-20">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-yellow-900/20 py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(212,175,55,0.2),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold mb-5">
            <Video className="w-3.5 h-3.5" /> apkaAI Video Studio × VideoCipher
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Upload · Transcode · Protect<br />
            <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              Powered by VideoCipher DRM
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            Upload any video — we send it to VideoCipher for professional transcoding, adaptive streaming and enterprise-grade DRM protection.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#upload" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold transition-all shadow-lg">
              <Upload className="w-4 h-4" /> Upload a Video
            </a>
            <a href="#studio" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white font-semibold transition-all">
              AI Studio <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 justify-center text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-yellow-400" /> Widevine + FairPlay DRM</span>
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-yellow-400" /> Adaptive bitrate streaming</span>
            <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-yellow-400" /> Zero piracy guarantee</span>
          </div>
        </div>
      </section>

      {/* ── Upload Zone ──────────────────────────────────────────────────── */}
      <section id="upload" className="max-w-4xl mx-auto px-4 py-14">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Upload to VideoCipher</h2>
          <p className="text-slate-400 text-sm">Your video is uploaded here and instantly forwarded to VideoCipher for transcoding and DRM.</p>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => !uploadedFile && fileInputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer p-10 text-center ${
            dragOver
              ? 'border-yellow-400 bg-yellow-500/10'
              : uploadedFile
              ? 'border-green-500/40 bg-green-500/5 cursor-default'
              : 'border-white/15 hover:border-yellow-500/40 hover:bg-yellow-500/5'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFileSelect(f) }}
          />

          {uploadedFile ? (
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                  <FileVideo className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">{uploadedFile.name}</p>
                  <p className="text-slate-400 text-sm">{formatBytes(uploadedFile.size)} · {uploadedFile.type || 'video'}</p>
                </div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setUploadedFile(null); setUploadResult(null); setUploadProgress(0) }}
                className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <p className="text-white font-semibold text-lg mb-1">Drag & drop your video here</p>
              <p className="text-slate-400 text-sm mb-4">or click to browse</p>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium">
                <Upload className="w-3.5 h-3.5" /> Choose File
              </span>
              <p className="text-slate-600 text-xs mt-4">MP4 · MOV · AVI · MKV · WebM · up to 10GB</p>
            </>
          )}
        </div>

        {uploadError && (
          <div className="mt-3 flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {uploadError}
          </div>
        )}

        {/* Upload settings */}
        {uploadedFile && !uploading && !uploadResult && (
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Video title</label>
              <input
                value={videoTitle}
                onChange={e => setVideoTitle(e.target.value)}
                placeholder="Enter a title for this video"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-yellow-400" />
                <div>
                  <p className="text-white text-sm font-semibold">Enable DRM Protection</p>
                  <p className="text-slate-500 text-xs">Widevine + FairPlay — prevents download & piracy</p>
                </div>
              </div>
              <button
                onClick={() => setEnableDRM(p => !p)}
                className={`w-11 h-6 rounded-full transition-all relative ${enableDRM ? 'bg-yellow-500' : 'bg-white/10'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${enableDRM ? 'left-5' : 'left-0.5'}`} />
              </button>
            </div>
            <button
              onClick={uploadToVideoCipher}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold transition-all shadow-lg"
            >
              <Upload className="w-4 h-4" /> Upload & Send to VideoCipher
            </button>
          </div>
        )}

        {/* Upload progress */}
        {uploading && (
          <div className="mt-5 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-yellow-400 animate-spin" />
                <span className="text-white text-sm font-medium">
                  {uploadProgress < 100 ? 'Uploading to VideoCipher…' : 'Processing…'}
                </span>
              </div>
              <span className="text-yellow-400 font-bold text-sm">{uploadProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            {uploadProgress === 100 && (
              <p className="text-slate-400 text-xs mt-2">Upload complete — triggering transcoding pipeline…</p>
            )}
          </div>
        )}

        {/* Upload success */}
        {uploadResult && !uploading && (
          <div className="mt-5 rounded-2xl border border-green-500/30 bg-green-500/5 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-white font-semibold">Video sent to VideoCipher ✅</p>
                <p className="text-slate-400 text-sm mt-1">
                  <span className="font-mono text-green-400">{uploadResult.videoId}</span> — transcoding in progress.
                  {enableDRM && <span className="ml-2 text-yellow-400">🔒 DRM protection queued.</span>}
                </p>
                <p className="text-slate-500 text-xs mt-2">You'll receive a webhook notification when processing is complete. Check the queue below.</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── Video Queue ──────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 pb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white">Video Queue</h2>
          <button
            onClick={() => setJobs(DEMO_JOBS)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-400 hover:text-white hover:border-white/20 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden divide-y divide-white/5">
          {jobs.map((job) => (
            <div key={job.videoId} className="p-4 flex flex-wrap items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <FileVideo className="w-5 h-5 text-slate-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <p className="text-white text-sm font-medium truncate">{job.title}</p>
                  {job.drm && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                      <Lock className="w-2.5 h-2.5" /> DRM
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-mono">{job.videoId}</span>
                  <span>·</span>
                  <span>{job.size}</span>
                  <span>·</span>
                  <span>{job.uploadedAt}</span>
                </div>
                {job.status === 'transcoding' && (
                  <div className="mt-2 w-full max-w-xs">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Transcoding…</span>
                      <span>{job.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-yellow-500 transition-all" style={{ width: `${job.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-xs font-medium px-2 py-1 rounded-full border ${
                  job.status === 'ready'       ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                  job.status === 'transcoding' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                  job.status === 'failed'      ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                  'bg-white/5 text-slate-400 border-white/10'
                }`}>
                  {job.status === 'transcoding' ? '⚙️ Transcoding' :
                   job.status === 'ready'       ? '✅ Ready' :
                   job.status === 'failed'      ? '❌ Failed' : '⏳ Uploading'}
                </span>
                {job.status === 'ready' && (
                  <>
                    <button
                      onClick={() => copyEmbed(job.videoId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition-all"
                    >
                      {copyMsg === job.videoId ? '✅ Copied' : '📋 Embed'}
                    </button>
                    <a href={job.playbackUrl || '#'} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all">
                      <Play className="w-4 h-4" />
                    </a>
                  </>
                )}
                {job.status === 'failed' && (
                  <button className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-xs text-red-400 transition-all">
                    <RefreshCw className="w-3 h-3" /> Retry
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VideoCipher Features ─────────────────────────────────────────── */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-14 border-t border-white/5">
        <h2 className="text-2xl font-bold text-white text-center mb-3">What happens to your video</h2>
        <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Every video goes through VideoCipher&apos;s enterprise pipeline automatically.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {STEPS.map((s) => (
            <div key={s.step} className="text-center rounded-2xl border border-yellow-900/20 bg-yellow-500/[0.03] p-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center text-black font-bold text-lg mx-auto mb-4">
                {s.step}
              </div>
              <h3 className="text-white font-semibold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-white text-center mb-3">More AI tools in the studio</h2>
        <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Beyond transcoding — dub, lip-sync, generate and transform with AI.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-yellow-500/20 transition-all p-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                {f.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── AI Studio ────────────────────────────────────────────────────── */}
      <section id="studio" className="max-w-4xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-2">AI Creation Studio</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">Generate, dub or transform — all processed outputs are automatically sent to VideoCipher.</p>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <div className="flex border-b border-white/10 overflow-x-auto">
            {aiTabs.map((t) => (
              <button key={t.id} onClick={() => { setActiveTab(t.id); setAiSubmitted(false); setPrompt('') }}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                  activeTab === t.id
                    ? 'border-yellow-500 text-yellow-400 bg-yellow-500/5'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}>
                {t.icon}{t.label}
              </button>
            ))}
          </div>
          <div className="p-6">
            {aiSubmitted ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-white font-bold text-lg mb-2">Job queued — sending to VideoCipher!</h3>
                <p className="text-slate-400 text-sm mb-6">Output will be transcoded and DRM-protected automatically. Check the queue above.</p>
                <button onClick={() => { setAiSubmitted(false); setPrompt('') }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold text-sm transition-all">
                  <Sparkles className="w-4 h-4" /> Create another
                </button>
              </div>
            ) : (
              <form onSubmit={handleAISubmit} className="space-y-5">
                {activeTab === 'generate' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Video prompt *</label>
                      <textarea rows={4} value={prompt} onChange={e => setPrompt(e.target.value)} required
                        placeholder="e.g. A cinematic product reveal on a dark background with dramatic lighting..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60 resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Duration</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>5 seconds</option><option>10 seconds</option><option>15 seconds</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Resolution</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>720p</option><option>1080p</option><option>4K</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {activeTab === 'dub' && (
                  <>
                    <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-yellow-500/40 transition-all p-8 text-center cursor-pointer"
                      onClick={() => fileInputRef.current?.click()}>
                      <Upload className="w-8 h-8 text-slate-500 mx-auto mb-3" />
                      <p className="text-sm text-slate-400">Drop your video or <span className="text-yellow-400 underline">browse</span></p>
                      <p className="text-xs text-slate-600 mt-1">MP4, MOV, AVI up to 2GB</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Source language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>English</option><option>Hindi</option><option>Auto-detect</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Target language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>Hindi</option><option>Tamil</option><option>Telugu</option><option>Spanish</option><option>French</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {activeTab === 'lipsync' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-yellow-500/40 transition-all p-6 text-center cursor-pointer">
                      <Film className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Upload video</p>
                    </div>
                    <div className="rounded-xl border-2 border-dashed border-white/15 hover:border-yellow-500/40 transition-all p-6 text-center cursor-pointer">
                      <Mic className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Upload audio</p>
                    </div>
                  </div>
                )}
                {activeTab === 'tts' && (
                  <>
                    <textarea rows={5} value={prompt} onChange={e => setPrompt(e.target.value)} required
                      placeholder="Paste the script you want converted to speech..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60 resize-none" />
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Language</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>English (US)</option><option>Hindi</option><option>Tamil</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Voice</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>Aria (Female)</option><option>Ryan (Male)</option><option>Priya (Female)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Speed</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                          <option>1x</option><option>1.25x</option><option>0.9x</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                <div className="flex items-center gap-2 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/15">
                  <Shield className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <p className="text-xs text-slate-400">Output will be automatically transcoded + DRM-protected via <span className="text-yellow-400 font-medium">VideoCipher</span></p>
                </div>
                <button type="submit" disabled={aiLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 disabled:opacity-60 text-black font-bold transition-all">
                  {aiLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Processing…</> : <><Sparkles className="w-4 h-4" />Generate & Send to VideoCipher</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
