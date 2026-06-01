'use client'

import { motion } from 'framer-motion'
import { statColor, statMax } from '@/lib/utils'

interface StatBlockProps {
  label: string
  value: number
  statKey: string
  delay?: number
}

const statEmoji: Record<string, string> = {
  hp: '❤️',
  attack: '⚔️',
  defense: '🛡️',
  specialAttack: '✨',
  speed: '💨',
}

export function StatBlock({ label, value, statKey, delay = 0 }: StatBlockProps) {
  const color = statColor(statKey)
  const max = statMax(statKey)
  const pct = Math.min(100, (value / max) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-center gap-3"
    >
      <span className="text-sm w-4">{statEmoji[statKey] ?? '•'}</span>
      <span className="text-xs text-gray-400 w-20 shrink-0">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: delay + 0.1, duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <span className="text-sm font-bold w-10 text-right" style={{ color }}>
        {value}
      </span>
    </motion.div>
  )
}
