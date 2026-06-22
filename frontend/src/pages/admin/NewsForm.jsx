import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getAddNewsForm, getEditNews, createNews, updateNews } from '../../api/endpoints'
import { getApiError, getImageUrl } from '../../utils/helpers'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

export default function NewsForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', content: '', category: '' })
  const [categories, setCategories] = useState([])
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        if (isEdit) {
          const { data } = await getEditNews(id)
          if (data.success) {
            const article = data.data.article
            setForm({ title: article.title, content: article.content, category: article.category?._id || article.category })
            setPreview(getImageUrl(article.image))
            setCategories(data.data.categories || [])
          }
        } else {
          const { data } = await getAddNewsForm()
          if (data.success) setCategories(data.data || [])
        }
      } catch (err) {
        setError(getApiError(err))
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, isEdit])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const formData = new FormData()
    formData.append('title', form.title)
    formData.append('content', form.content)
    formData.append('category', form.category)
    if (image) formData.append('image', image)

    try {
      if (isEdit) {
        await updateNews(id, formData)
      } else {
        if (!image) {
          setError('Image is required')
          setSaving(false)
          return
        }
        await createNews(formData)
      }
      navigate('/admin/news')
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner />

  const categoryOptions = [
    { value: '', label: 'Select category' },
    ...categories.map((c) => ({ value: c._id, label: c.name })),
  ]

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-900">{isEdit ? 'Edit Article' : 'New Article'}</h2>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Alert type="error" message={error} onClose={() => setError('')} />
        <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <Textarea label="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows={8} />
        <Select label="Category" options={categoryOptions} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Image {!isEdit && '(required)'}</label>
          <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} className="text-sm" />
          {preview && <img src={preview} alt="Preview" className="mt-3 h-40 rounded-lg object-cover" />}
        </div>
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? 'Saving...' : isEdit ? 'Update' : 'Create'}</Button>
          <Button type="button" variant="outline" onClick={() => navigate('/admin/news')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
