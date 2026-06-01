import { sql, mapPartner } from '@/lib/db'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params

  const rows = await sql`
    SELECT * FROM partners WHERE username = ${username} LIMIT 1
  `

  if (!rows.length) {
    return Response.json({ error: 'Not found' }, { status: 404 })
  }

  return Response.json(mapPartner(rows[0]))
}
