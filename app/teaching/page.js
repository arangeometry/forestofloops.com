import { PageHead, Rows } from '../../components/Kit'
import { teaching } from '../../lib/content'
import { crumbs, JsonLd, page } from '../../lib/seo'

export const metadata = page('/teaching')

export default function Teaching() {
  return (
    <>
      <JsonLd data={crumbs('/teaching')} />
      <PageHead title="Teaching" strip={[['First term', 'Fall 2025'], ['Latest term', 'Fall 2026'], ['Department', 'Mathematics, NMSU']]} />
      <section className="sec plain">
        <Rows head="h2" items={teaching.map((t) => ({ title: t.term, body: <ol className="lines num">{t.items.map((i) => <li key={i}>{i}</li>)}</ol> }))} />
      </section>
    </>
  )
}
