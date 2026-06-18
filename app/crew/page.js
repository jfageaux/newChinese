import Link from 'next/link'
import { crew } from '../../lib/data'
import { colorizeChars } from '../../lib/tones'

function ColoredText({ zh, py, size = '1.4rem' }) {
  const chars = colorizeChars(zh, py)
  return (
    <span style={{ fontSize: size, letterSpacing: '0.04em' }}>
      {chars.map((c, i) => (
        <span key={i} style={{ color: c.color }}>{c.char}</span>
      ))}
    </span>
  )
}

export default function Crew() {
  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" className="back-link">← Back</Link>
        <h1 style={{ marginTop: '1rem', fontSize: '1.75rem' }}>
          <ColoredText zh="船员" py="chuányuán" size="1.75rem" />
          <span style={{ color: '#4b5563', fontSize: '1rem', marginLeft: '0.75rem' }}>
            Crew · COSCO SHIPPING CARNATION
          </span>
        </h1>
      </div>

      <div className="crew-grid">
        {crew.map((c, i) => (
          <div key={i} className="crew-card">
            <div style={{ marginBottom: '0.35rem' }}>
              <ColoredText zh={c.zh} py={c.py} size="1.65rem" />
            </div>
            <div style={{ color: '#f3f4f6', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
              {c.name}
            </div>
            <div style={{ color: '#6b7280', fontSize: '0.78rem', fontStyle: 'italic' }}>{c.py}</div>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem', marginTop: '0.1rem' }}>{c.en}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
