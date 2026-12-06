import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center gap-6 p-6 text-center">
      <h1 className="font-display text-5xl font-black uppercase">Missed this moment</h1>
      <Link to="/" className="mx-auto rounded-full bg-ink px-8 py-4 font-semibold text-paper">
        Back to the party
      </Link>
    </main>
  )
}
