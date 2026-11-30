import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="info-page">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has moved.</p>
      <Link className="btn" href="/">
        Go to the home page
      </Link>
    </main>
  )
}
