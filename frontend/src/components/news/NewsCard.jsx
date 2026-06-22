import { Link } from 'react-router-dom'
import { formatDate, getImageUrl } from '../../utils/helpers'

export default function NewsCard({ article }) {
  return (
    <Link to={`/article/${article._id}`} className="group block overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-video overflow-hidden">
        <img
          src={getImageUrl(article.image)}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        {article.category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
            {article.category.name}
          </span>
        )}
        <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-slate-900 group-hover:text-accent">
          {article.title}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
          {article.author && (
            <Link
              to={`/author/${article.author._id}`}
              onClick={(e) => e.stopPropagation()}
              className="hover:text-accent"
            >
              {article.author.fullname}
            </Link>
          )}
          <span>·</span>
          <span>{formatDate(article.createdAt)}</span>
        </div>
      </div>
    </Link>
  )
}
