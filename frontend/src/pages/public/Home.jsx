import { useEffect, useState } from 'react'
import { getHome } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import HeroArticle from '../../components/news/HeroArticle'
import NewsGrid from '../../components/news/NewsGrid'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'
import { NewsCardSkeleton } from '../../components/ui/Skeleton'

export default function Home() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getHome()
      .then(({ data }) => {
        if (data.success) setNews(data.data.news || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => <NewsCardSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  if (error) return <Alert type="error" message={error} />

  const [featured, ...rest] = news

  return (
    <div className="space-y-10">
      <section>
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Latest Stories</h1>
        {featured && <HeroArticle article={featured} />}
      </section>
      <section>
        <h2 className="mb-6 text-xl font-semibold text-slate-900">More News</h2>
        <NewsGrid articles={rest} emptyMessage="No articles published yet." />
      </section>
    </div>
  )
}
