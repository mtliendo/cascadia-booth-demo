import { ImageResponse } from 'next/og'
import { sql, mapPartner } from '@/lib/db'
import { getTypeColor } from '@/lib/utils'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params

  const rows = await sql`
    SELECT * FROM partners WHERE username = ${username} LIMIT 1
  `

  if (!rows.length) {
    return new Response('Not found', { status: 404 })
  }

  const partner = mapPartner(rows[0])
  const typeColor = getTypeColor(partner.partnerType ?? 'Normal')

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          background: 'linear-gradient(135deg, #0d0d1a 0%, #1a1a3e 60%, #0d0d1a 100%)',
          width: '1200px',
          height: '630px',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '60px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '60%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: typeColor.glow,
            filter: 'blur(80px)',
          }}
        />

        {/* Left: Branding & stats */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            color: 'white',
            flex: 1,
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px' }}>⚔️</span>
            <span style={{ fontSize: '28px', opacity: 0.7, fontWeight: 600 }}>
              GitMon
            </span>
          </div>

          <span
            style={{
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-1px',
            }}
          >
            @{partner.username}
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginTop: '4px',
            }}
          >
            <span
              style={{
                background: typeColor.bg,
                color: typeColor.text,
                borderRadius: '20px',
                padding: '4px 16px',
                fontSize: '22px',
                fontWeight: 700,
              }}
            >
              {partner.partnerType}
            </span>
            <span style={{ fontSize: '24px', opacity: 0.8 }}>
              Lv. {partner.level}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '28px',
              marginTop: '20px',
              fontSize: '22px',
            }}
          >
            <span>❤️ {partner.hp} HP</span>
            <span>⚔️ {partner.attack} ATK</span>
            <span>✨ {partner.specialAttack} SP.ATK</span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '28px',
              fontSize: '22px',
            }}
          >
            <span>🛡️ {partner.defense} DEF</span>
            <span>💨 {partner.speed} SPD</span>
          </div>

          <div
            style={{
              marginTop: '24px',
              fontSize: '18px',
              opacity: 0.5,
            }}
          >
            gitmon.app · Battle stats powered by GitHub
          </div>
        </div>

        {/* Right: Creature image */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '380px',
            height: '380px',
            borderRadius: '24px',
            background: 'rgba(255,255,255,0.05)',
            border: `2px solid ${typeColor.bg}`,
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          {partner.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={partner.imageUrl}
              width={360}
              height={360}
              style={{ borderRadius: '20px', objectFit: 'contain' }}
              alt={partner.username}
            />
          ) : (
            <span style={{ fontSize: '80px' }}>⚔️</span>
          )}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
