import { auth0 } from '@/lib/auth0'
import { sql, mapPartner } from '@/lib/db'
import { ProfileClient } from './ProfileClient'
import type { Partner } from '@/types'

export const dynamic = 'force-dynamic'

export default async function ProfilePage() {
  const session = await auth0.getSession()

  let existingPartner: Partner | null = null

  if (session) {
    const userRows = await sql`
      SELECT username FROM users WHERE id = ${session.user.sub} LIMIT 1
    `
    const username = userRows[0]?.username as string | undefined

    if (username) {
      const partnerRows = await sql`
        SELECT * FROM partners WHERE username = ${username} LIMIT 1
      `
      existingPartner = partnerRows[0] ? mapPartner(partnerRows[0]) : null
    }
  }

  return <ProfileClient initialPartner={existingPartner} />
}
