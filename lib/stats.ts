import type { GitHubData, BattleStats } from '@/types'

const languageToType: Record<string, string> = {
  TypeScript: 'Psychic',
  JavaScript: 'Electric',
  Python: 'Grass',
  Rust: 'Steel',
  Go: 'Electric',
  Ruby: 'Fire',
  'C++': 'Fighting',
  Java: 'Rock',
  Swift: 'Ice',
  Kotlin: 'Dragon',
  PHP: 'Poison',
  'C#': 'Normal',
  Shell: 'Ghost',
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function computeStats(data: GitHubData): BattleStats {
  return {
    hp: clamp(50 + data.commitCount, 10, 999),
    attack: clamp(data.publicRepos * 3, 10, 150),
    defense: clamp(data.mergedPRs * 4, 10, 150),
    specialAttack: clamp(10 + data.totalStars, 10, 200),
    speed: clamp(data.followers * 2, 10, 150),
    level: clamp(data.accountAgeYears, 1, 20),
    partnerType: languageToType[data.topLanguage] ?? 'Normal',
  }
}
