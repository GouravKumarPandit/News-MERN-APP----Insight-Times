import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getArticle } from '../../api/endpoints'
import { formatDate, getApiError, getImageUrl } from '../../utils/helpers'
import CommentList from '../../components/comments/CommentList'
import CommentForm from '../../components/comments/CommentForm'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function ArticlePage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    getArticle(id)
      .then(({ data: res }) => {
        if (res.success) setData(res.data)
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner />
  if (error) return <Alert type="error" message={error} />

  const article = data?.singleNews

  return (
    <article>
      {article?.category && (
        <Link to={`/category/${article.category.slug}`} className="text-sm font-semibold uppercase tracking-wide text-accent">
          {article.category.name}
        </Link>
      )}
      <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">{article?.title}</h1>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        {article?.author && (
          <Link to={`/author/${article.author._id}`} className="font-medium hover:text-accent">
            {article.author.fullname}
          </Link>
        )}
        <span>·</span>
        <span>{formatDate(article?.createdAt)}</span>
      </div>
      <img
        src={getImageUrl(article?.image)}
        alt={article?.title}
        className="mt-6 w-full rounded-2xl object-cover shadow-md"
      />
      <div className="prose-content mt-8 text-lg">{article?.content}</div>

      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="mb-6 text-xl font-bold text-slate-900">Comments ({data?.comments?.length || 0})</h2>
        <CommentList comments={data?.comments} />
        <div className="mt-8 rounded-xl bg-slate-50 p-6">
          <h3 className="mb-4 font-semibold text-slate-900">Leave a Comment</h3>
          <CommentForm articleId={id} />
        </div>
      </section>
    </article>
  )
}
