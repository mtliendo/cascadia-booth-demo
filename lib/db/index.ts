import { neon } from '@neondatabase/serverless'
import type { Partner } from '@/types'

export const sql = neon(process.env.DATABASE_URL!)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapPartner(row: Record<string, any>): Partner {
  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    imageUrl: row.image_url ?? null,
    imageStatus: row.image_status ?? 'pending',
    imagePrompt: row.image_prompt ?? null,
    hp: row.hp,
    attack: row.attack,
    defense: row.defense,
    specialAttack: row.special_attack,
    speed: row.speed,
    level: row.level,
    partnerType: row.partner_type,
    githubData: row.github_data ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
