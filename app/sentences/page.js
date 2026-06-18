import Link from 'next/link'
import { sentences } from '../../lib/data'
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

export default function Sentences() {
  return (
    <main style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/" className="back-link">← Back</Link>
        <h1 style={{ marginTop: '1rem', fontSize: '1.75rem' }}>
          <ColoredText zh="句子" py="jùzi" size="1.75rem" />
          <span style={{ color: '#4b5563', fontSize: '1rem', marginLeft: '0.75rem' }}>Sentences</span>
        </h1>
      </div>

      <div>
        {sentences.map((s) => (
          <div key={s.num} className="sentence-row">
            <span style={{ color: '#374151', fontSize: '0.8rem', paddingTop: '0.15rem' }}>{s.num}</span>
            <div>
              <div><ColoredText zh={s.zh} py={s.py} /></div>
              <div style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '0.3rem', fontStyle: 'italic' }}>{s.py}</div>
              <div style={{ color: '#d1d5db', fontSize: '0.9rem', marginTop: '0.2rem' }}>{s.en}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
