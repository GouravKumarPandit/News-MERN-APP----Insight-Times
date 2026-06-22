import { useEffect, useState } from 'react'
import { getUsers, createUser, getEditUser, updateUser, deleteUser } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ fullname: '', username: '', password: '', role: 'author' })
  const [saving, setSaving] = useState(false)

  const fetchUsers = () => {
    setLoading(true)
    getUsers()
      .then(({ data }) => {
        if (data.success) setUsers(data.data || [])
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchUsers() }, [])

  const openCreate = () => {
    setEditId(null)
    setForm({ fullname: '', username: '', password: '', role: 'author' })
    setModalOpen(true)
  }

  const openEdit = async (id) => {
    try {
      const { data } = await getEditUser(id)
      if (data.success) {
        setEditId(id)
        setForm({ fullname: data.data.fullname, username: data.data.username, password: '', role: data.data.role })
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
      const payload = { fullname: form.fullname, role: form.role }
      if (!editId) {
        payload.username = form.username
        payload.password = form.password
        await createUser(payload)
      } else {
        if (form.password) payload.password = form.password
        await updateUser(editId, payload)
      }
      setModalOpen(false)
      fetchUsers()
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteUser(deleteId)
      setDeleteId(null)
      fetchUsers()
    } catch (err) {
      setError(getApiError(err))
    }
  }

  const columns = [
    { key: 'fullname', label: 'Name', render: (row) => <span className="font-medium">{row.fullname}</span> },
    { key: 'username', label: 'Username' },
    { key: 'role', label: 'Role', render: (row) => <span className="capitalize">{row.role}</span> },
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
          <h2 className="text-2xl font-bold text-slate-900">Users</h2>
          <p className="mt-1 text-slate-600">Manage admin and author accounts</p>
        </div>
        <Button onClick={openCreate}>+ Add User</Button>
      </div>
      <div className="mt-6">
        <Alert type="error" message={error} onClose={() => setError('')} />
        {loading ? <Spinner /> : <Table columns={columns} data={users} />}
      </div>

      <Modal open={modalOpen} title={editId ? 'Edit User' : 'Add User'} onClose={() => setModalOpen(false)} onConfirm={handleSave} confirmText={saving ? 'Saving...' : 'Save'} confirmVariant="primary">
        <div className="space-y-3">
          <Input label="Full Name" value={form.fullname} onChange={(e) => setForm({ ...form, fullname: e.target.value })} />
          {!editId && <Input label="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />}
          <Input label={editId ? 'New Password (optional)' : 'Password'} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Select label="Role" options={[{ value: 'author', label: 'Author' }, { value: 'admin', label: 'Admin' }]} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </div>
      </Modal>

      <Modal open={!!deleteId} title="Delete User" onClose={() => setDeleteId(null)} onConfirm={handleDelete} confirmText="Delete">
        Are you sure you want to delete this user?
      </Modal>
    </div>
  )
}
