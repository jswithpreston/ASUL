import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="sec">
      <div className="w stack" style={{ gap: 20 }}>
        <div className="eyebrow">404</div>
        <h1>We couldn’t find that page</h1>
        <p className="muted">It may have moved. Try the programmes, or go back home.</p>
        <div className="row">
          <Link className="btn btn-primary" href="/programmes">Browse programmes</Link>
          <Link className="btn btn-outline" href="/">Home</Link>
        </div>
      </div>
    </section>
  )
}
