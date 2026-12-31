'use client'
import { useState } from 'react'
import { Flame, Tag, Clock, Zap, Star, ExternalLink, ChevronRight, Bell, CheckCircle2 } from 'lucide-react'

const OFFERS = [
  { id: 1, tool: 'ChatGPT Plus', category: 'AI Chat', originalPrice: '₹1,700/mo', offerPrice: '₹999/mo', discount: '41% OFF', badge: '🔥 Hot Deal', expires: '31 Dec 2026', logo: '🤖', description: 'GPT-4o + DALL·E 3 + browsing. Limited seats via apkaAI partner link.', link: '#', verified: true },
  { id: 2, tool: 'Cursor Pro', category: 'Coding', originalPrice: '₹1,660/mo', offerPrice: '₹830/mo', discount: '50% OFF', badge: '⚡ Flash Sale', expires: '25 Dec 2026', logo: '💻', description: 'AI-powered code editor. 2 months free on annual plan via apkaAI.', link: '#', verified: true },
  { id: 3, tool: 'Midjourney', category: 'Image Gen', originalPrice: '₹830/mo', offerPrice: '₹499/mo', discount: '40% OFF', badge: '🎨 Creative Deal', expires: '28 Dec 2026', logo: '🎨', description: 'Basic plan at a discounted rate. 200 image generations/month.', link: '#', verified: true },
  { id: 4, tool: 'ElevenLabs', category: 'Voice AI', originalPrice: '₹1,250/mo', offerPrice: '₹625/mo', discount: '50% OFF', badge: '🎙️ Limited', expires: '30 Dec 2026', logo: '🎙️', description: 'Starter plan with 30,000 characters/month. 29 languages.', link: '#', verified: false },
  { id: 5, tool: 'Jasper AI', category: 'Writing', originalPrice: '₹3,300/mo', offerPrice: '₹1,650/mo', discount: '50% OFF', badge: '✍️ Writer Deal', expires: '31 Dec 2026', logo: '✍️', description: 'Creator plan — unlimited words, 50+ templates, Jasper Chat.', link: '#', verified: true },
  { id: 6, tool: 'Runway Gen-3', category: 'Video AI', originalPrice: '₹1,250/mo', offerPrice: '₹750/mo', discount: '40% OFF', badge: '🎬 Video Deal', expires: '26 Dec 2026', logo: '🎬', description: 'Standard plan. 625 credits/month for AI video generation.', link: '#', verified: true },
  { id: 7, tool: 'Notion AI', category: 'Productivity', originalPrice: '₹830/mo', offerPrice: '₹415/mo', discount: '50% OFF', badge: '📝 Productivity', expires: '31 Dec 2026', logo: '📝', description: 'AI add-on for Notion. Unlimited AI writes, summaries and Q&A.', link: '#', verified: true },
  { id: 8, tool: 'Perplexity Pro', category: 'AI Search', originalPrice: '₹1,660/mo', offerPrice: '₹830/mo', discount: '50% OFF', badge: '🔍 Search Deal', expires: '29 Dec 2026', logo: '🔍', description: 'Unlimited Pro searches, file uploads, API access.', link: '#', verified: false },
]

const CATEGORIES = ['All', 'AI Chat', 'Coding', 'Image Gen', 'Voice AI', 'Writing', 'Video AI', 'Productivity', 'AI Search']

function getTimeLeft(expires: string) {
  const diff = new Date(expires).getTime() - Date.now()
  if (diff <= 0) return 'Expired'
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Last day!'
  return `${days}d left`
}

export default function BestOfferPage() {
  const [category, setCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filtered = category === 'All' ? OFFERS : OFFERS.filter(o => o.category === category)

  return (
    <div className="min-h-screen bg-[#08051A] text-slate-100 pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 py-16 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(220,38,38,0.2),transparent)]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold mb-5">
            <Flame className="w-3.5 h-3.5" /> Best AI Tool Deals — December 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Best Offers on<br />
            <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">Premium AI Tools</span>
          </h1>
          <p className="text-slate-400 text-lg mb-8">
            Exclusive discounts on 70+ AI tools — verified deals, updated daily. Save up to 50% on ChatGPT, Cursor, Midjourney and more.
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><Tag className="w-4 h-4 text-yellow-400" /> {OFFERS.length} active deals</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-400" /> Verified by apkaAI</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-red-400" /> Updated daily</span>
          </div>
        </div>
      </section>

      {/* Category filter */}
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                category === c
                  ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold'
                  : 'border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-white/20'
              }`}>{c}</button>
          ))}
        </div>
      </div>

      {/* Deals grid */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(offer => (
            <div key={offer.id} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-yellow-500/30 hover:bg-white/[0.05] transition-all p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{offer.logo}</span>
                  <div>
                    <p className="text-white font-semibold text-sm">{offer.tool}</p>
                    <p className="text-slate-500 text-xs">{offer.category}</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/20">{offer.discount}</span>
              </div>

              <div className="mb-2">
                <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  {offer.badge}
                </span>
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mb-4 flex-1">{offer.description}</p>

              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-slate-500 text-xs line-through">{offer.originalPrice}</p>
                  <p className="text-yellow-400 font-extrabold text-lg">{offer.offerPrice}</p>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-semibold ${getTimeLeft(offer.expires) === 'Last day!' ? 'text-red-400' : 'text-slate-500'}`}>
                    <Clock className="w-3 h-3 inline mr-0.5" />{getTimeLeft(offer.expires)}
                  </p>
                  {offer.verified && <p className="text-xs text-green-400 mt-0.5"><CheckCircle2 className="w-3 h-3 inline mr-0.5" />Verified</p>}
                </div>
              </div>

              <a href={offer.link} target="_blank" rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-bold text-sm transition-all">
                Claim Offer <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-white/[0.02] border-t border-white/5 py-14 px-4">
        <div className="max-w-xl mx-auto text-center">
          <Bell className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Get deal alerts</h2>
          <p className="text-slate-400 text-sm mb-6">New deals drop every day. Get notified before they expire.</p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 text-green-400 font-semibold">
              <CheckCircle2 className="w-5 h-5" /> You&apos;re subscribed! We&apos;ll alert you on new deals.
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubscribed(true) }} className="flex gap-2 max-w-sm mx-auto">
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500/60" />
              <button type="submit" className="px-5 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold text-sm whitespace-nowrap">
                Alert Me
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
