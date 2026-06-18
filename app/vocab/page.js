import Link from 'next/link'
import { vocab } from '../../lib/data'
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

export default function Vocab() {
  return (
    <main style={{ maxWidth: 940, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" className="back-link">← Back</Link>
        <h1 style={{ marginTop: '1rem', fontSize: '1.75rem' }}>
          <ColoredText zh="词汇" py="cíhuì" size="1.75rem" />
          <span style={{ color: '#4b5563', fontSize: '1rem', marginLeft: '0.75rem' }}>Vocab · hover to reveal</span>
        </h1>
      </div>

      {vocab.map((section) => (
        <div key={section.category} className="vocab-section">
          <h2 style={{ fontSize: '0.8rem', color: '#4b5563', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid #111', paddingBottom: '0.5rem' }}>
            {section.category}
          </h2>
          <div className="vocab-grid">
            {section.words.map((w) => (
              <div key={w.zh} className="vocab-card">
                <div className="vocab-tooltip">
                  <div style={{ color: '#9ca3af', fontSize: '0.78rem', marginBottom: '0.15rem' }}>{w.py}</div>
                  <div style={{ color: '#e5e7eb', fontSize: '0.8rem' }}>{w.en}</div>
                </div>
                <ColoredText zh={w.zh} py={w.py} size="1.5rem" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </main>
  )
}
