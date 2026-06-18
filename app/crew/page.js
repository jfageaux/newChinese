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
    <main style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" className="back-link">← Back</Link>
        <h1 style={{ marginTop: '1rem', fontSize: '1.75rem' }}>
          <ColoredText zh="船员" py="chuányuán" size="1.75rem" />
          <span style={{ color: '#4b5563', fontSize: '1rem', marginLeft: '0.75rem' }}>Crew</span>
        </h1>
      </div>

      <div className="crew-grid">
        {crew.map((c) => (
          <div key={c.zh} className="crew-card">
            <div><ColoredText zh={c.zh} py={c.py} size="1.75rem" /></div>
            <div style={{ color: '#6b7280', fontSize: '0.82rem', marginTop: '0.4rem', fontStyle: 'italic' }}>{c.py}</div>
            <div style={{ color: '#d1d5db', fontSize: '0.88rem', marginTop: '0.2rem' }}>{c.en}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
