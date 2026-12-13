import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <Helmet><title>Page not found — BRASA</title><meta name="robots" content="noindex" /></Helmet>
      <div>
        <p className="eyebrow mb-4 justify-center">404</p>
        <h1 className="display text-[clamp(3rem,12vw,9rem)]">This plate <span className="serif-i text-ember">is empty.</span></h1>
        <Link to="/" className="btn btn-primary mt-10">Back to the menu</Link>
      </div>
    </main>
  )
}
