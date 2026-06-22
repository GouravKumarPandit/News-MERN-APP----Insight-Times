import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getNews, deleteNews } from '../../api/endpoints'
import { formatDate, getApiError, getImageUrl } from '../../utils/helpers'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

export default function NewsList() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const fetchNews = () => {
    setLoading(true)
    getNews()
      .then(({ data }) => {
        if (data.success) setArticles(data.data || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchNews() }, [])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteNews(deleteId)
      setDeleteId(null)
      fetchNews()
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setDeleting(false)
    }
  }

  const columns = [
    {
      key: 'image',
      label: 'Image',
      render: (row) => (
        <img src={getImageUrl(row.image)} alt="" className="h-10 w-16 rounded object-cover" />
      ),
    },
    { key: 'title', label: 'Title', render: (row) => <span className="font-medium">{row.title}</span> },
    { key: 'category', label: 'Category', render: (row) => row.category?.name || '—' },
    { key: 'author', label: 'Author', render: (row) => row.author?.fullname || '—' },
    { key: 'createdAt', label: 'Date', render: (row) => formatDate(row.createdAt) },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <Link to={`/admin/news/${row._id}/edit`}>
            <Button variant="outline" className="!px-2 !py-1 text-xs">Edit</Button>
          </Link>
          <Button variant="danger" className="!px-2 !py-1 text-xs" onClick={() => setDeleteId(row._id)}>Delete</Button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Articles</h2>
          <p className="mt-1 text-slate-600">Manage news articles</p>
        </div>
        <Link to="/admin/news/new"><Button>+ New Article</Button></Link>
      </div>
      <div className="mt-6">
        <Alert type="error" message={error} onClose={() => setError('')} />
        {loading ? <Spinner /> : <Table columns={columns} data={articles} />}
      </div>
      <Modal open={!!deleteId} title="Delete Article" onClose={() => setDeleteId(null)} onConfirm={handleDelete} confirmText={deleting ? 'Deleting...' : 'Delete'}>
        Are you sure you want to delete this article? This cannot be undone.
      </Modal>
    </div>
  )
}
