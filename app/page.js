import Link from 'next/link'

const TITLE = [
  { char: '海', color: '#ef4444' },
  { char: '事', color: '#22c55e' },
  { char: '中', color: '#3b82f6' },
  { char: '文', color: '#a855f7' },
]

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '2.5rem',
      padding: '2rem',
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', letterSpacing: '0.1em', lineHeight: 1 }}>
          {TITLE.map(({ char, color }, i) => (
            <span key={i} style={{ color }}>{char}</span>
          ))}
        </h1>
        <p style={{ color: '#4b5563', marginTop: '0.75rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>
          Maritime Chinese · HSK 2–3
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { href: '/sentences', zh: '句子', en: 'Sentences' },
          { href: '/vocab',     zh: '词汇', en: 'Vocab' },
          { href: '/crew',      zh: '船员', en: 'Crew' },
        ].map(({ href, zh, en }) => (
          <Link key={href} href={href}>
            <div className="nav-card">
              <div style={{ fontSize: '2.25rem', marginBottom: '0.4rem' }}>{zh}</div>
              <div style={{ color: '#6b7280', fontSize: '0.85rem', letterSpacing: '0.06em' }}>{en}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="tone-legend">
        {[
          { color: '#ef4444', label: '1st tone' },
          { color: '#22c55e', label: '2nd tone' },
          { color: '#3b82f6', label: '3rd tone' },
          { color: '#a855f7', label: '4th tone' },
        ].map(({ color, label }) => (
          <div key={label} className="tone-dot">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
            {label}
          </div>
        ))}
      </div>
    </main>
  )
}
