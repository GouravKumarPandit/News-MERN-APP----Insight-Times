import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-slate-300">404</h1>
      <p className="mt-4 text-xl text-slate-600">Page not found</p>
      <Link to="/" className="mt-6 text-accent hover:underline">Back to Home</Link>
    </div>
  )
}
