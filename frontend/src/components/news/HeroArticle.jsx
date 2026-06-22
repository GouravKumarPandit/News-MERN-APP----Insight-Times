import { Link } from 'react-router-dom'
import { formatDate, getImageUrl } from '../../utils/helpers'

export default function HeroArticle({ article }) {
  if (!article) return null
  return (
    <Link to={`/article/${article._id}`} className="group relative block overflow-hidden rounded-2xl bg-slate-900 shadow-lg">
      <img
        src={getImageUrl(article.image)}
        alt={article.title}
        className="aspect-[21/9] w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        {article.category && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
            {article.category.name}
          </span>
        )}
        <h2 className="mt-3 text-2xl font-bold text-white md:text-4xl group-hover:underline">
          {article.title}
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          {article.author?.fullname} · {formatDate(article.createdAt)}
        </p>
      </div>
    </Link>
  )
}
