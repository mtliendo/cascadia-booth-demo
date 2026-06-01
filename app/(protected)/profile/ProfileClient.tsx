'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ConnectGitHubButton } from '@/components/ConnectGitHubButton'
import { PartnerCard, PartnerCardSkeleton, PartnerCardLocked } from '@/components/PartnerCard'
import { ShareButton } from '@/components/ShareButton'
import { usePartnerStatus } from '@/hooks/usePartnerStatus'
import type { Partner } from '@/types'

interface ProfileClientProps {
  initialPartner: Partner | null
}

export function ProfileClient({ initialPartner }: ProfileClientProps) {
  const [pendingUsername, setPendingUsername] = useState<string | null>(
    initialPartner?.imageStatus === 'pending' ? initialPartner.username : null
  )

  const { data: polledPartner } = usePartnerStatus(pendingUsername)

  const partner = polledPartner ?? initialPartner
  const isReady = partner?.imageStatus === 'ready'
  const isFailed = partner?.imageStatus === 'failed'
  const isGenerating =
    pendingUsername && (!partner || partner.imageStatus === 'pending')
  const hasNoPartner = !partner && !pendingUsername

  function handleConnected(username: string) {
    setPendingUsername(username)
  }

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
        <div className="flex items-center gap-4">
          <Link
            href="/leaderboard"
            className="text-white/60 hover:text-white text-sm transition-colors"
          >
            Leaderboard
          </Link>
          <a
            href="/auth/logout"
            className="text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            Logout
          </a>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          {/* State 1: No partner */}
          {hasNoPartner && (
            <motion.div
              key="not-connected"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-10"
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-3">Your Battle Partner Awaits</h1>
                <p className="text-white/50 text-lg max-w-md">
                  Connect GitHub to transform your commits, stars, and repos into a
                  unique AI-generated creature.
                </p>
              </div>

              <div className="w-full max-w-xs">
                <PartnerCardLocked />
              </div>

              <div className="flex flex-col items-center gap-4">
                <ConnectGitHubButton onConnected={handleConnected} />
                <p className="text-white/30 text-xs text-center max-w-sm">
                  GitHub access is stored securely via Auth0 Token Vault.
                  We read commits, repos, stars, PRs, and followers — nothing is written.
                </p>
              </div>

              <div className="w-full border-t border-white/10 pt-8">
                <p className="text-white/30 text-xs text-center mb-4 uppercase tracking-widest">
                  Stats derived from
                </p>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  {[
                    { emoji: '💾', label: 'Commits', stat: '→ HP' },
                    { emoji: '📦', label: 'Repos', stat: '→ Attack' },
                    { emoji: '⭐', label: 'Stars', stat: '→ Sp. Atk' },
                    { emoji: '👥', label: 'Followers', stat: '→ Speed' },
                    { emoji: '🔀', label: 'Merged PRs', stat: '→ Defense' },
                    { emoji: '📅', label: 'Account Age', stat: '→ Level' },
                  ].map(({ emoji, label, stat }) => (
                    <div key={label} className="rounded-xl bg-white/5 p-3">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <div className="text-white/60 text-xs">{label}</div>
                      <div className="text-violet-400 text-xs font-bold">{stat}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* State 2: Generating */}
          {isGenerating && (
            <motion.div
              key="generating"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-10"
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-5xl mb-4"
                >
                  ⚔️
                </motion.div>
                <h1 className="text-3xl font-bold mb-3">Summoning Your Partner…</h1>
                <p className="text-white/50">
                  Crunching your GitHub stats and generating your creature.
                  <br />
                  This takes about 30 seconds.
                </p>
              </div>
              <div className="w-full max-w-xs">
                <PartnerCardSkeleton />
              </div>
              <div className="flex items-center gap-2 text-white/30 text-sm">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Checking status every 3 seconds…
              </div>
            </motion.div>
          )}

          {/* State 3: Ready */}
          {isReady && partner && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-8"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="text-center"
              >
                <p className="text-violet-400 text-sm font-semibold mb-2 uppercase tracking-widest">
                  Your GitMon Partner
                </p>
                <h1 className="text-4xl font-bold">Meet your creature!</h1>
              </motion.div>

              <div className="w-full max-w-sm">
                <PartnerCard partner={partner} showRawData />
              </div>

              <div className="flex flex-col items-center gap-4">
                <ShareButton username={partner.username} />
                <Link
                  href={`/partner/${partner.username}`}
                  className="text-white/40 hover:text-white/70 text-sm underline underline-offset-4 transition-colors"
                >
                  View public profile →
                </Link>
              </div>

              <div className="border-t border-white/10 pt-6 w-full text-center">
                <button
                  onClick={() => setPendingUsername(null)}
                  className="text-white/30 hover:text-white/50 text-xs transition-colors"
                  type="button"
                >
                  Regenerate with latest GitHub data →
                </button>
              </div>
            </motion.div>
          )}

          {/* State: Failed */}
          {isFailed && (
            <motion.div
              key="failed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-6 text-center"
            >
              <div className="text-5xl">💥</div>
              <h1 className="text-3xl font-bold">Image Generation Failed</h1>
              <p className="text-white/50 max-w-md">
                Your stats were saved but the creature image couldn&apos;t be generated.
                Try regenerating below.
              </p>
              {partner && (
                <div className="w-full max-w-sm">
                  <PartnerCard partner={partner} showRawData />
                </div>
              )}
              <ConnectGitHubButton onConnected={handleConnected} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
