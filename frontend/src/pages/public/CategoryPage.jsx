import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getCategory } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import NewsGrid from '../../components/news/NewsGrid'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function CategoryPage() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    getCategory(slug)
      .then(({ data: res }) => {
        if (res.success) setData(res.data)
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <Spinner />
  if (error) return <Alert type="error" message={error} />

  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">{data?.category?.name}</h1>
      {data?.category?.description && (
        <p className="mb-8 text-slate-600">{data.category.description}</p>
      )}
      <NewsGrid articles={data?.news} emptyMessage="No articles in this category." />
    </div>
  )
}
