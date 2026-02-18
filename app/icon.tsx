import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1a1815',
          border: '1.5px solid #c8a97e',
          fontFamily: 'monospace',
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#c8a97e',
            letterSpacing: '-0.5px',
          }}
        >
          AF
        </span>
      </div>
    ),
    { ...size }
  )
}
