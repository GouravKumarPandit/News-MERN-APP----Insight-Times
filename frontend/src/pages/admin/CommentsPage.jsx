import { useEffect, useState } from 'react'
import { getComments, updateCommentStatus, deleteComment } from '../../api/endpoints'
import { formatDate, getApiError } from '../../utils/helpers'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
}

export default function CommentsPage() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  const fetchComments = () => {
    setLoading(true)
    getComments()
      .then(({ data }) => {
        if (data.success) setComments(data.data || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchComments() }, [])

  const handleStatus = async (id, status) => {
    try {
      await updateCommentStatus(id, status)
      fetchComments()
    } catch (err) {
      setError(getApiError(err))
    }
  }

  const handleDelete = async () => {
    try {
      await deleteComment(deleteId)
      setDeleteId(null)
      fetchComments()
    } catch (err) {
      setError(getApiError(err))
    }
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'content', label: 'Comment', render: (row) => <span className="line-clamp-2 max-w-xs">{row.content}</span> },
    { key: 'article', label: 'Article', render: (row) => row.article?.title || '—' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusColors[row.status]}`}>
          {row.status}
        </span>
      ),
    },
    { key: 'createdAt', label: 'Date', render: (row) => formatDate(row.createdAt) },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.status !== 'approved' && (
            <Button variant="outline" className="!px-2 !py-1 text-xs" onClick={() => handleStatus(row._id, 'approved')}>Approve</Button>
          )}
          {row.status !== 'rejected' && (
            <Button variant="outline" className="!px-2 !py-1 text-xs" onClick={() => handleStatus(row._id, 'rejected')}>Reject</Button>
          )}
          <Button variant="danger" className="!px-2 !py-1 text-xs" onClick={() => setDeleteId(row._id)}>Delete</Button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Comments</h2>
      <p className="mt-1 text-slate-600">Moderate reader comments</p>
      <div className="mt-6">
        <Alert type="error" message={error} onClose={() => setError('')} />
        {loading ? <Spinner /> : <Table columns={columns} data={comments} />}
      </div>
      <Modal open={!!deleteId} title="Delete Comment" onClose={() => setDeleteId(null)} onConfirm={handleDelete} confirmText="Delete">
        Are you sure you want to delete this comment?
      </Modal>
    </div>
  )
}
