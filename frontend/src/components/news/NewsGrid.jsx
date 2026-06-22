import NewsCard from './NewsCard'

export default function NewsGrid({ articles, emptyMessage = 'No articles found.' }) {
  if (!articles?.length) {
    return (
      <div className="rounded-xl bg-white p-12 text-center text-slate-500 shadow-sm">
        {emptyMessage}
      </div>
    )
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <NewsCard key={article._id} article={article} />
      ))}
    </div>
  )
}
