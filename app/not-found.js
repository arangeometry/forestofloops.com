import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <h1 className="plain-title">This loop doesn’t close</h1>
      <div className="page"><p>There’s no page at this address. <Link href="/">Go to the home page</Link>.</p></div>
    </>
  )
}
