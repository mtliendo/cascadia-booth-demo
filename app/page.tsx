import type { Metadata } from 'next'
import Link from 'next/link'
import { getTypeColor } from '@/lib/utils'
import type { Partner } from '@/types'

export const metadata: Metadata = {
  title: 'GitMon — Your GitHub Profile, Evolved',
  description:
    'Transform your GitHub activity into a unique AI-generated battle creature. Connect your GitHub, get your stats mapped, share your partner.',
}

const EXAMPLE_PARTNERS: Partial<Partner>[] = [
  {
    username: 'type_script_hero',
    partnerType: 'Psychic',
    level: 8,
    hp: 342,
    attack: 90,
    defense: 56,
    specialAttack: 124,
    speed: 70,
    imageUrl: null,
  },
  {
    username: 'rustacean_dev',
    partnerType: 'Steel',
    level: 15,
    hp: 680,
    attack: 150,
    defense: 120,
    specialAttack: 88,
    speed: 64,
    imageUrl: null,
  },
  {
    username: 'py_wizard',
    partnerType: 'Grass',
    level: 5,
    hp: 128,
    attack: 45,
    defense: 36,
    specialAttack: 200,
    speed: 44,
    imageUrl: null,
  },
]

function ExampleCard({ partner }: { partner: Partial<Partner> }) {
  const typeColor = getTypeColor(partner.partnerType ?? 'Normal')

  return (
    <div
      className="rounded-2xl border border-white/10 p-5 flex flex-col gap-4"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
        boxShadow: `0 0 40px ${typeColor.glow}`,
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
          style={{ background: typeColor.bg, color: typeColor.text }}
        >
          {partner.partnerType}
        </span>
        <span className="text-white/50 text-sm font-mono">LV. {partner.level}</span>
      </div>

      <div
        className="h-32 rounded-xl flex items-center justify-center text-5xl"
        style={{ background: `${typeColor.bg}22` }}
      >
        ⚔️
      </div>

      <p className="text-white/70 text-sm font-mono">@{partner.username}</p>

      <div className="flex flex-col gap-1.5">
        {[
          { label: 'HP', value: partner.hp ?? 0, max: 999, color: '#f87171' },
          { label: 'ATK', value: partner.attack ?? 0, max: 150, color: '#fb923c' },
          { label: 'SP.ATK', value: partner.specialAttack ?? 0, max: 200, color: '#a78bfa' },
        ].map(({ label, value, max, color }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-white/30 text-xs w-12 shrink-0">{label}</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{ width: `${(value / max) * 100}%`, backgroundColor: color }}
              />
            </div>
            <span className="text-xs font-bold w-8 text-right" style={{ color }}>
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0d0d1a] text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span>⚔️</span>
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            GitMon
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/leaderboard"
            className="text-white/50 hover:text-white text-sm transition-colors"
          >
            Leaderboard
          </Link>
          <Link
            href="/auth/login?returnTo=/profile"
            className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(124,58,237,0.3) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-5xl mx-auto px-6 py-24 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Powered by Auth0 Token Vault + Nano Banana AI
          </div>

          <h1 className="text-6xl font-black leading-tight mb-6 tracking-tight">
            Your GitHub history.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Your battle partner.
            </span>
          </h1>

          <p className="text-white/50 text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            GitMon reads your real GitHub data and generates a unique AI creature with
            battle stats that reflect your actual coding activity.
          </p>

          <Link
            href="/auth/login?connection=github&returnTo=/profile"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-lg font-bold shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            Create Your Partner
          </Link>

          <p className="text-white/20 text-sm mt-4">
            Login with GitHub · Stats generated instantly · Image in ~30s
          </p>
        </div>
      </section>

      {/* Example cards */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <p className="text-center text-white/30 text-sm mb-8 uppercase tracking-widest">
          Example Partners
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {EXAMPLE_PARTNERS.map((p) => (
            <ExampleCard key={p.username} partner={p} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 py-16 border-t border-white/10">
        <h2 className="text-center text-2xl font-bold mb-12">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Connect GitHub',
              desc: 'Login and authorize read-only GitHub access via Auth0 Token Vault. Nothing is written to your account.',
              color: '#a78bfa',
            },
            {
              step: '02',
              title: 'Stats Are Mapped',
              desc: 'Commits → HP. Repos → Attack. Stars → Sp. Atk. Followers → Speed. PRs → Defense. Account age → Level.',
              color: '#60a5fa',
            },
            {
              step: '03',
              title: 'Partner Generated',
              desc: 'Nano Banana AI generates a unique pixel art creature based on your stats and top programming language.',
              color: '#34d399',
            },
          ].map(({ step, title, desc, color }) => (
            <div key={step} className="flex flex-col gap-3">
              <span
                className="text-4xl font-black tabular-nums"
                style={{ color, opacity: 0.5 }}
              >
                {step}
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA footer */}
      <section className="border-t border-white/10 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to meet your partner?</h2>
        <p className="text-white/40 mb-8">Takes less than a minute.</p>
        <Link
          href="/auth/login?connection=github&returnTo=/profile"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:scale-105 transition-all shadow-lg shadow-violet-500/20"
        >
          Get Started →
        </Link>
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-white/20 text-xs">
        GitMon · Cascadia Conference Demo · Built with Auth0 Token Vault + Nano Banana AI
      </footer>
    </div>
  )
}
