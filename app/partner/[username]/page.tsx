import type { Metadata } from 'next'
import Link from 'next/link'
import { sql, mapPartner } from '@/lib/db'
import { PartnerCard } from '@/components/PartnerCard'
import { ShareButton } from '@/components/ShareButton'
import type { Partner } from '@/types'

async function fetchPartner(username: string): Promise<Partner | null> {
  const rows = await sql`
    SELECT * FROM partners WHERE username = ${username} LIMIT 1
  `
  return rows[0] ? mapPartner(rows[0]) : null
}

type Props = {
  params: Promise<{ username: string }>
}

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  const partner = await fetchPartner(username)

  if (!partner) {
    return { title: 'Partner Not Found · GitMon' }
  }

  return {
    title: `${username}'s GitMon Partner`,
    description: `Level ${partner.level} ${partner.partnerType}-type · ${partner.hp} HP · See the battle stats generated from their GitHub profile.`,
    openGraph: {
      title: `${username}'s GitMon Partner`,
      description: `Level ${partner.level} ${partner.partnerType}-type · ${partner.hp} HP`,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/og/${username}`,
          width: 1200,
          height: 630,
          alt: `${username}'s GitMon partner card`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${username}'s GitMon Partner`,
      description: `Level ${partner.level} ${partner.partnerType}-type · ${partner.hp} HP`,
      images: [`${process.env.NEXT_PUBLIC_BASE_URL}/api/og/${username}`],
    },
  }
}

export default async function PartnerPage({ params }: Props) {
  const { username } = await params
  const partner = await fetchPartner(username)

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
          href="/leaderboard"
          className="text-white/60 hover:text-white text-sm transition-colors"
        >
          Leaderboard
        </Link>
      </nav>

      <main className="max-w-xl mx-auto px-6 py-16">
        {!partner ? (
          <div className="text-center">
            <div className="text-6xl mb-6">🔍</div>
            <h1 className="text-3xl font-bold mb-3">Partner Not Found</h1>
            <p className="text-white/50 mb-8">
              @{username} hasn&apos;t generated their GitMon partner yet.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
            >
              Create yours →
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <p className="text-white/40 text-sm mb-2 uppercase tracking-widest">
                GitMon Partner
              </p>
              <h1 className="text-3xl font-bold">@{partner.username}</h1>
            </div>

            <div className="w-full max-w-sm">
              <PartnerCard partner={partner} showRawData />
            </div>

            <div className="flex flex-col items-center gap-4">
              <ShareButton username={partner.username} />

              <div className="flex items-center gap-4 text-sm text-white/30">
                <Link href="/" className="hover:text-white/60 transition-colors">
                  Create yours →
                </Link>
                <span>·</span>
                <Link
                  href="/leaderboard"
                  className="hover:text-white/60 transition-colors"
                >
                  See leaderboard
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
