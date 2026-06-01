export type ImageStatus = 'pending' | 'ready' | 'failed'

export type PartnerType =
  | 'Psychic'
  | 'Electric'
  | 'Grass'
  | 'Steel'
  | 'Fire'
  | 'Fighting'
  | 'Rock'
  | 'Ice'
  | 'Dragon'
  | 'Poison'
  | 'Normal'
  | 'Ghost'

export interface GitHubData {
  username: string
  bio: string | null
  topLanguage: string
  commitCount: number
  publicRepos: number
  totalStars: number
  followers: number
  mergedPRs: number
  accountAgeYears: number
  avatarUrl: string
}

export interface BattleStats {
  hp: number
  attack: number
  defense: number
  specialAttack: number
  speed: number
  level: number
  partnerType: string
}

export interface Partner {
  id: string
  userId: string
  username: string
  imageUrl: string | null
  imageStatus: string
  imagePrompt: string | null
  hp: number
  attack: number
  defense: number
  specialAttack: number
  speed: number
  level: number
  partnerType: string
  githubData: string | null
  createdAt: Date | null
  updatedAt: Date | null
}

export interface LeaderboardEntry extends Partner {
  rank: number
}
