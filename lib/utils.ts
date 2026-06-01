export const typeColors: Record<string, { bg: string; text: string; glow: string }> = {
  Psychic: { bg: '#f472b6', text: '#fff', glow: 'rgba(244,114,182,0.4)' },
  Electric: { bg: '#facc15', text: '#1a1a1a', glow: 'rgba(250,204,21,0.4)' },
  Grass: { bg: '#4ade80', text: '#1a1a1a', glow: 'rgba(74,222,128,0.4)' },
  Steel: { bg: '#94a3b8', text: '#fff', glow: 'rgba(148,163,184,0.4)' },
  Fire: { bg: '#f97316', text: '#fff', glow: 'rgba(249,115,22,0.4)' },
  Fighting: { bg: '#ef4444', text: '#fff', glow: 'rgba(239,68,68,0.4)' },
  Rock: { bg: '#a78bfa', text: '#fff', glow: 'rgba(167,139,250,0.4)' },
  Ice: { bg: '#67e8f9', text: '#1a1a1a', glow: 'rgba(103,232,249,0.4)' },
  Dragon: { bg: '#818cf8', text: '#fff', glow: 'rgba(129,140,248,0.4)' },
  Poison: { bg: '#c084fc', text: '#fff', glow: 'rgba(192,132,252,0.4)' },
  Normal: { bg: '#d1d5db', text: '#1a1a1a', glow: 'rgba(209,213,219,0.4)' },
  Ghost: { bg: '#6366f1', text: '#fff', glow: 'rgba(99,102,241,0.4)' },
  Water: { bg: '#38bdf8', text: '#fff', glow: 'rgba(56,189,248,0.4)' },
}

export function getTypeColor(type: string) {
  return typeColors[type] ?? typeColors['Normal']
}

export function statColor(statName: string): string {
  const colors: Record<string, string> = {
    hp: '#f87171',
    attack: '#fb923c',
    defense: '#60a5fa',
    specialAttack: '#a78bfa',
    speed: '#34d399',
  }
  return colors[statName] ?? '#9ca3af'
}

export function statMax(statName: string): number {
  const maxes: Record<string, number> = {
    hp: 999,
    attack: 150,
    defense: 150,
    specialAttack: 200,
    speed: 150,
  }
  return maxes[statName] ?? 200
}
