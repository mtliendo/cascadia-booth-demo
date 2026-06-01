import type { Metadata } from 'next'
import Link from 'next/link'
import { sql, mapPartner } from '@/lib/db'
import { LeaderboardRow } from '@/components/LeaderboardRow'
import type { LeaderboardEntry } from '@/types'

export const metadata: Metadata = {
  title: 'Leaderboard · GitMon',
  description: 'The top GitMon battle partners ranked by level and HP.',
}

export const dynamic = 'force-dynamic'

export default async function LeaderboardPage() {
  const rows = await sql`
    SELECT * FROM partners ORDER BY level DESC, hp DESC LIMIT 100
  `

  const entries: LeaderboardEntry[] = rows.map((row, i) => ({
    ...mapPartner(row),
    rank: i + 1,
  }))

  return (
    <div className="min-h-screen bg-[#0d0d1a] text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span>⚔️</span>
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            GitMon
          </span>
        </Link>
        <Link
          href="/auth/login?returnTo=/profile"
          className="text-violet-400 hover:text-violet-300 text-sm font-semibold transition-colors"
        >
          Create yours →
        </Link>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-violet-400 text-sm font-semibold mb-2 uppercase tracking-widest">
            Hall of Fame
          </p>
          <h1 className="text-4xl font-bold">Leaderboard</h1>
          <p className="text-white/40 mt-3">
            Ranked by Level · HP as tiebreaker · Updated every minute
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🌑</div>
            <h2 className="text-2xl font-bold mb-3">No partners yet</h2>
            <p className="text-white/40 mb-8">Be the first to generate your GitMon!</p>
            <Link
              href="/auth/login?returnTo=/profile"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
            >
              Create yours →
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {entries.map((entry) => (
              <LeaderboardRow key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
