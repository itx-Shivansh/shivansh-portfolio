import { ImageResponse } from 'next/og'
import { identity } from '@/content/identity'

export const runtime = 'edge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Colours mirror the editorial tokens in app/globals.css.
const OFF_WHITE = '#EDE8DD' // --color-text
const GOLD = '#F5B800' // --color-accent-gold
const MUTED = '#9A958A' // --color-text-muted-editorial

export default function Image() {
  const [firstName, lastName] = identity.name.split(' ')

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: '#000000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 100px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95, letterSpacing: '-3px' }}>
          <span style={{ color: OFF_WHITE, fontSize: 128, fontWeight: 400 }}>{firstName}</span>
          <span style={{ color: GOLD, fontSize: 128, fontWeight: 400 }}>{lastName}</span>
        </div>
        <div style={{ color: MUTED, fontSize: 30, marginTop: 40, letterSpacing: '0.01em' }}>
          {identity.role}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
