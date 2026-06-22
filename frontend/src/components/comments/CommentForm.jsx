import { useState } from 'react'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'
import Alert from '../ui/Alert'
import { postComment } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'

export default function CommentForm({ articleId }) {
  const [form, setForm] = useState({ name: '', email: '', content: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const { data } = await postComment(articleId, form)
      if (data.success) {
        setSuccess(data.message || 'Comment posted successfully! It will appear after approval.')
        setForm({ name: '', email: '', content: '' })
      }
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Alert type="success" message={success} onClose={() => setSuccess('')} />
      <Alert type="error" message={error} onClose={() => setError('')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <Textarea label="Comment" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows={4} />
      <Button type="submit" disabled={loading}>{loading ? 'Posting...' : 'Post Comment'}</Button>
    </form>
  )
}
