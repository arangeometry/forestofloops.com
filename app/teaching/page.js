import { teaching } from '../../lib/content'

export const metadata = {
  title: 'Teaching',
  description: 'Courses graded, tutored and assisted by Arannya Bhattacherjee at New Mexico State University, Fall 2025 to Fall 2026.',
  alternates: { canonical: '/teaching' },
}

export default function Teaching() {
  return (
    <>
      <h1 className="plain-title">Teaching</h1>
      <div className="page terms">
        {teaching.map((t) => (
          <section key={t.term}>
            <h2>{t.term}</h2>
            <ol>{t.items.map((i) => <li key={i}>{i}</li>)}</ol>
          </section>
        ))}
      </div>
    </>
  )
}
