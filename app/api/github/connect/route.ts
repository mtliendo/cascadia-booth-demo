import { after } from 'next/server'
import { auth0 } from '@/lib/auth0'
import { sql } from '@/lib/db'
import { fetchGitHubStats } from '@/lib/github'
import { computeStats } from '@/lib/stats'
import { generatePartnerImage } from '@/lib/nanoBanana'
import { uploadImageToBlob } from '@/lib/blob'
import type { GitHubData, BattleStats } from '@/types'

export async function POST() {
  const session = await auth0.getSession()
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let githubToken: string
  try {
    const tokenResult = await auth0.getAccessTokenForConnection({
      connection: 'github',
    })
    githubToken = tokenResult.token
  } catch {
    return Response.json(
      { error: 'GitHub not connected. Please link your GitHub account first.' },
      { status: 403 }
    )
  }

  let githubData: GitHubData
  try {
    githubData = await fetchGitHubStats(githubToken)
  } catch (err) {
    console.error('GitHub stats fetch failed:', err)
    return Response.json({ error: 'Failed to fetch GitHub data' }, { status: 500 })
  }

  const stats = computeStats(githubData)

  await sql`
    INSERT INTO users (id, username, email)
    VALUES (${session.user.sub}, ${githubData.username}, ${session.user.email ?? null})
    ON CONFLICT (id) DO UPDATE SET username = EXCLUDED.username
  `

  const partnerId = crypto.randomUUID()
  await sql`
    INSERT INTO partners (
      id, user_id, username, image_status, github_data,
      hp, attack, defense, special_attack, speed, level, partner_type
    ) VALUES (
      ${partnerId}, ${session.user.sub}, ${githubData.username}, 'pending',
      ${JSON.stringify(githubData)},
      ${stats.hp}, ${stats.attack}, ${stats.defense},
      ${stats.specialAttack}, ${stats.speed}, ${stats.level}, ${stats.partnerType}
    )
    ON CONFLICT (username) DO UPDATE SET
      hp = EXCLUDED.hp,
      attack = EXCLUDED.attack,
      defense = EXCLUDED.defense,
      special_attack = EXCLUDED.special_attack,
      speed = EXCLUDED.speed,
      level = EXCLUDED.level,
      partner_type = EXCLUDED.partner_type,
      github_data = EXCLUDED.github_data,
      image_status = 'pending',
      updated_at = NOW()
  `

  const existingRows = await sql`
    SELECT id FROM partners WHERE username = ${githubData.username} LIMIT 1
  `
  const resolvedPartnerId = (existingRows[0]?.id as string) ?? partnerId

  after(async () => {
    await generateAndStoreImage(resolvedPartnerId, githubData, stats)
  })

  return Response.json({ success: true, username: githubData.username })
}

async function generateAndStoreImage(
  partnerId: string,
  githubData: GitHubData,
  stats: BattleStats
) {
  try {
    const imageUrlOrBase64 = await generatePartnerImage({
      username: githubData.username,
      bio: githubData.bio,
      topLanguage: githubData.topLanguage,
      partnerType: stats.partnerType,
      level: stats.level,
      hp: stats.hp,
    })

    const url = await uploadImageToBlob(
      imageUrlOrBase64,
      `partners/${partnerId}.png`
    )

    await sql`
      UPDATE partners
      SET image_url = ${url}, image_status = 'ready', updated_at = NOW()
      WHERE id = ${partnerId}
    `
  } catch (err) {
    console.error('Image generation failed:', err)
    await sql`
      UPDATE partners
      SET image_status = 'failed', updated_at = NOW()
      WHERE id = ${partnerId}
    `
  }
}
