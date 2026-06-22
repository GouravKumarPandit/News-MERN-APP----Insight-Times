import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getAuthor } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import NewsGrid from '../../components/news/NewsGrid'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function AuthorPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    getAuthor(id)
      .then(({ data: res }) => {
        if (res.success) setData(res.data)
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner />
  if (error) return <Alert type="error" message={error} />

  return (
    <div>
      <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-bold text-white">
          {data?.author?.fullname?.charAt(0) || 'A'}
        </div>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">{data?.author?.fullname}</h1>
        <p className="mt-1 text-sm text-slate-500">@{data?.author?.username}</p>
      </div>
      <h2 className="mb-6 text-xl font-semibold text-slate-900">Articles by {data?.author?.fullname}</h2>
      <NewsGrid articles={data?.news} emptyMessage="This author hasn't published any articles yet." />
    </div>
  )
}
