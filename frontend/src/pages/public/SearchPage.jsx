import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchArticles } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import NewsGrid from '../../components/news/NewsGrid'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!q) {
      setArticles([])
      return
    }
    setLoading(true)
    searchArticles(q)
      .then(({ data }) => {
        if (data.success) setArticles(data.data.news || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [q])

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Search Results</h1>
      {q ? (
        <p className="mb-8 text-slate-600">Showing results for &ldquo;{q}&rdquo;</p>
      ) : (
        <p className="mb-8 text-slate-600">Enter a search term in the header.</p>
      )}
      {error && <Alert type="error" message={error} />}
      {loading ? <Spinner /> : <NewsGrid articles={articles} emptyMessage={q ? 'No articles found.' : 'Start searching above.'} />}
    </div>
  )
}
