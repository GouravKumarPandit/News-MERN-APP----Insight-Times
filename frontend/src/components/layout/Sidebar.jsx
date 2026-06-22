import { Link, NavLink } from 'react-router-dom'
import { formatDate } from '../../utils/helpers'

const categoryLinkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm transition-colors ${
    isActive
      ? 'bg-accent font-medium text-white'
      : 'text-slate-700 hover:bg-slate-50 hover:text-accent'
  }`

export default function Sidebar({ latestNews = [], categories = [] }) {
  return (
    <aside className="space-y-8">
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">Latest News</h3>
        <ul className="space-y-4">
          {latestNews.map((item) => (
            <li key={item._id}>
              <Link to={`/article/${item._id}`} className="group block">
                <p className="line-clamp-2 text-sm font-medium text-slate-800 group-hover:text-accent">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">{formatDate(item.createdAt)}</p>
              </Link>
            </li>
          ))}
          {!latestNews.length && <p className="text-sm text-slate-500">No recent articles</p>}
        </ul>
      </div>

      <div className="rounded-xl bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">Categories</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat._id}>
              <NavLink to={`/category/${cat.slug}`} className={categoryLinkClass}>
                {cat.name}
              </NavLink>
            </li>
          ))}
          {!categories.length && <p className="text-sm text-slate-500">No categories</p>}
        </ul>
      </div>
    </aside>
  )
}
