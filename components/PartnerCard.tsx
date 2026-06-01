'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { StatBlock } from './StatBlock'
import { getTypeColor } from '@/lib/utils'
import type { Partner } from '@/types'

interface PartnerCardProps {
  partner: Partner
  showRawData?: boolean
}

export function PartnerCard({ partner, showRawData = false }: PartnerCardProps) {
  const typeColor = getTypeColor(partner.partnerType ?? 'Normal')
  const githubData = partner.githubData ? JSON.parse(partner.githubData) : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative rounded-3xl overflow-hidden border border-white/10"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        boxShadow: `0 0 60px ${typeColor.glow}`,
      }}
    >
      {/* Glow orb behind image */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: typeColor.bg, transform: 'translate(30%, -30%)' }}
      />

      <div className="relative p-6 flex flex-col gap-6">
        {/* Header row */}
        <div className="flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
            style={{ background: typeColor.bg, color: typeColor.text }}
          >
            {partner.partnerType}
          </span>
          <span className="text-white/60 text-sm font-mono">
            LV. <span className="text-white font-bold text-base">{partner.level}</span>
          </span>
        </div>

        {/* Creature image */}
        <div className="flex justify-center">
          {partner.imageUrl ? (
            <div
              className="relative w-48 h-48 rounded-2xl overflow-hidden"
              style={{ boxShadow: `0 0 30px ${typeColor.glow}` }}
            >
              <Image
                src={partner.imageUrl}
                alt={`${partner.username}'s GitMon partner`}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <div
              className="w-48 h-48 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${typeColor.bg}22, ${typeColor.bg}11)`,
                border: `1px solid ${typeColor.bg}44`,
              }}
            >
              <span className="text-6xl">⚔️</span>
            </div>
          )}
        </div>

        {/* Username */}
        <div className="text-center">
          <p className="text-white/50 text-sm">@</p>
          <p className="text-white font-bold text-xl">{partner.username}</p>
        </div>

        {/* Stats */}
        <div className="flex flex-col gap-2.5">
          <StatBlock label="HP" value={partner.hp} statKey="hp" delay={0.1} />
          <StatBlock label="Attack" value={partner.attack} statKey="attack" delay={0.2} />
          <StatBlock label="Defense" value={partner.defense} statKey="defense" delay={0.3} />
          <StatBlock label="Sp. Atk" value={partner.specialAttack} statKey="specialAttack" delay={0.4} />
          <StatBlock label="Speed" value={partner.speed} statKey="speed" delay={0.5} />
        </div>

        {/* Raw GitHub data (transparency panel) */}
        {showRawData && githubData && (
          <div className="border-t border-white/10 pt-4">
            <p className="text-white/40 text-xs font-mono mb-3 uppercase tracking-wider">
              GitHub Source Data
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {[
                { label: 'Commits (90d)', value: githubData.commitCount },
                { label: 'Public Repos', value: githubData.publicRepos },
                { label: 'Total Stars', value: githubData.totalStars },
                { label: 'Followers', value: githubData.followers },
                { label: 'Merged PRs (90d)', value: githubData.mergedPRs },
                { label: 'Account Age', value: `${githubData.accountAgeYears}y` },
                { label: 'Top Language', value: githubData.topLanguage },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between bg-white/5 rounded-lg px-2 py-1">
                  <span className="text-white/40">{label}</span>
                  <span className="text-white/80">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function PartnerCardSkeleton() {
  return (
    <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 p-6 flex flex-col gap-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-6 w-20 rounded-full bg-white/10" />
        <div className="h-5 w-16 rounded bg-white/10" />
      </div>
      <div className="flex justify-center">
        <div className="w-48 h-48 rounded-2xl bg-white/10" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="h-3 w-8 rounded bg-white/10" />
        <div className="h-5 w-32 rounded bg-white/10" />
      </div>
      <div className="flex flex-col gap-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-white/10" />
            <div className="w-20 h-3 rounded bg-white/10" />
            <div className="flex-1 h-2 rounded-full bg-white/10" />
            <div className="w-10 h-3 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function PartnerCardLocked() {
  return (
    <div
      className="rounded-3xl overflow-hidden border border-white/10 p-6 flex flex-col gap-6"
      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)' }}
    >
      <div className="flex items-center justify-between">
        <div className="h-6 w-20 rounded-full bg-white/10" />
        <span className="text-white/30 text-sm font-mono">LV. ???</span>
      </div>
      <div className="flex justify-center">
        <div className="w-48 h-48 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <span className="text-6xl grayscale opacity-40">⚔️</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-white/20 text-sm">@</p>
        <p className="text-white/20 font-bold text-xl">???</p>
      </div>
      <div className="flex flex-col gap-2.5">
        {['HP', 'Attack', 'Defense', 'Sp. Atk', 'Speed'].map((label) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-sm w-4 opacity-20">•</span>
            <span className="text-xs text-white/20 w-20 shrink-0">{label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/5" />
            <span className="text-sm font-bold w-10 text-right text-white/20">???</span>
          </div>
        ))}
      </div>
    </div>
  )
}
