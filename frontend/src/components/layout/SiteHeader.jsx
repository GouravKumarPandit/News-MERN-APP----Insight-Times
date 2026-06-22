import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getImageUrl } from '../../utils/helpers'

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-accent text-white'
      : 'text-slate-700 hover:bg-slate-50 hover:text-accent'
  }`

const mobileNavLinkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-accent text-white' : 'hover:bg-slate-50'
  }`

export default function SiteHeader({ setting, categories = [] }) {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            {setting?.website_logo && !logoError && (
              <img
                src={getImageUrl(setting.website_logo)}
                alt=""
                className="h-8 w-8 rounded object-cover"
                onError={() => setLogoError(true)}
              />
            )}
            <span className="text-xl font-bold text-slate-900">
              {setting?.website_title || 'News Portal'}
            </span>
          </Link>

          <form onSubmit={handleSearch} className="hidden flex-1 max-w-md md:block">
            <input
              type="search"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </form>

          <div className="flex items-center gap-3">
            {!isAuthenticated && (
              <Link
                to="/admin/login"
                className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:inline-flex"
              >
                Login
              </Link>
            )}
            <button
              className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-slate-100 py-2 md:block">
          <ul className="flex flex-wrap gap-1">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
            </li>
            {categories.map((cat) => (
              <li key={cat._id}>
                <NavLink to={`/category/${cat.slug}`} className={navLinkClass}>
                  {cat.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <input
              type="search"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm"
            />
          </form>
          <nav className="space-y-1">
            <NavLink to="/" end className={mobileNavLinkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
            {categories.map((cat) => (
              <NavLink
                key={cat._id}
                to={`/category/${cat.slug}`}
                className={mobileNavLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {cat.name}
              </NavLink>
            ))}
            {!isAuthenticated && (
              <Link
                to="/admin/login"
                className="block rounded-lg bg-accent px-3 py-2 text-center text-sm font-medium text-white hover:bg-accent-hover"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
