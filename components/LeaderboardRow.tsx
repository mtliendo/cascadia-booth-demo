import Link from 'next/link'
import Image from 'next/image'
import { getTypeColor } from '@/lib/utils'
import type { LeaderboardEntry } from '@/types'

interface LeaderboardRowProps {
  entry: LeaderboardEntry
}

const rankDisplay = (rank: number) => {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}

export function LeaderboardRow({ entry }: LeaderboardRowProps) {
  const typeColor = getTypeColor(entry.partnerType ?? 'Normal')

  return (
    <Link href={`/partner/${entry.username}`}>
      <div className="flex items-center gap-4 px-5 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all group cursor-pointer">
        {/* Rank */}
        <div className="w-10 text-center font-bold text-lg shrink-0">
          {rankDisplay(entry.rank)}
        </div>

        {/* Image */}
        <div
          className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white/5 flex items-center justify-center"
          style={{ border: `1px solid ${typeColor.bg}44` }}
        >
          {entry.imageUrl ? (
            <Image
              src={entry.imageUrl}
              alt={entry.username}
              width={48}
              height={48}
              className="object-contain"
            />
          ) : (
            <span className="text-2xl">⚔️</span>
          )}
        </div>

        {/* Username */}
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold truncate group-hover:text-violet-300 transition-colors">
            @{entry.username}
          </p>
        </div>

        {/* Type */}
        <span
          className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide shrink-0"
          style={{ background: typeColor.bg, color: typeColor.text }}
        >
          {entry.partnerType}
        </span>

        {/* Level */}
        <div className="text-right shrink-0 w-16">
          <p className="text-white/40 text-xs">Level</p>
          <p className="text-white font-bold">{entry.level}</p>
        </div>

        {/* HP */}
        <div className="text-right shrink-0 w-16">
          <p className="text-white/40 text-xs">HP</p>
          <p className="text-red-400 font-bold">{entry.hp}</p>
        </div>

        <svg
          className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </Link>
  )
}
