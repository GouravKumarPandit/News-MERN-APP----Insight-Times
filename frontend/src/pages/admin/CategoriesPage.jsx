import { useEffect, useState } from 'react'
import { getCategories, createCategory, getEditCategory, updateCategory, deleteCategory } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [saving, setSaving] = useState(false)

  const fetchCategories = () => {
    setLoading(true)
    getCategories()
      .then(({ data }) => {
        if (data.success) setCategories(data.data || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCategories() }, [])

  const openCreate = () => {
    setEditId(null)
    setForm({ name: '', description: '' })
    setModalOpen(true)
  }

  const openEdit = async (id) => {
    try {
      const { data } = await getEditCategory(id)
      if (data.success) {
        setEditId(id)
        setForm({ name: data.data.name, description: data.data.description || '' })
        setModalOpen(true)
      }
    } catch (err) {
      setError(getApiError(err))
    }
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    try {
      if (editId) {
        await updateCategory(editId, form)
      } else {
        await createCategory(form)
      }
      setModalOpen(false)
      fetchCategories()
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteCategory(deleteId)
      setDeleteId(null)
      fetchCategories()
    } catch (err) {
      setError(getApiError(err))
    }
  }

  const columns = [
    { key: 'name', label: 'Name', render: (row) => <span className="font-medium">{row.name}</span> },
    { key: 'slug', label: 'Slug' },
    { key: 'description', label: 'Description', render: (row) => row.description || '—' },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <Button variant="outline" className="!px-2 !py-1 text-xs" onClick={() => openEdit(row._id)}>Edit</Button>
          <Button variant="danger" className="!px-2 !py-1 text-xs" onClick={() => setDeleteId(row._id)}>Delete</Button>
        </div>
      ),
    },
  ]

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Categories</h2>
          <p className="mt-1 text-slate-600">Organize your articles</p>
        </div>
        <Button onClick={openCreate}>+ Add Category</Button>
      </div>
      <div className="mt-6">
        <Alert type="error" message={error} onClose={() => setError('')} />
        {loading ? <Spinner /> : <Table columns={columns} data={categories} />}
      </div>

      <Modal open={modalOpen} title={editId ? 'Edit Category' : 'Add Category'} onClose={() => setModalOpen(false)} onConfirm={handleSave} confirmText={saving ? 'Saving...' : 'Save'} confirmVariant="primary">
        <div className="space-y-3">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
        </div>
      </Modal>

      <Modal open={!!deleteId} title="Delete Category" onClose={() => setDeleteId(null)} onConfirm={handleDelete} confirmText="Delete">
        Are you sure? Categories with articles cannot be deleted.
      </Modal>
    </div>
  )
}
