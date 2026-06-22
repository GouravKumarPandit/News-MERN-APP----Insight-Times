import { useEffect, useState } from 'react'
import { getSettings, saveSettings } from '../../api/endpoints'
import { getApiError, getImageUrl } from '../../utils/helpers'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import Alert from '../../components/ui/Alert'
import Spinner from '../../components/ui/Spinner'

const initialForm = {
  website_title: '',
  footer_description: '',
  linkedin: '',
  github: '',
  instagram: '',
}

export default function SettingsPage() {
  const [form, setForm] = useState(initialForm)
  const [logo, setLogo] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    getSettings()
      .then(({ data }) => {
        if (data.success && data.data) {
          setForm({
            website_title: data.data.website_title || '',
            footer_description: data.data.footer_description || '',
            linkedin: data.data.linkedin || '',
            github: data.data.github || '',
            instagram: data.data.instagram || '',
          })
          if (data.data.website_logo) setPreview(getImageUrl(data.data.website_logo))
        }
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [])

  const handleLogoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setLogo(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')
    const formData = new FormData()
    formData.append('website_title', form.website_title)
    formData.append('footer_description', form.footer_description)
    formData.append('linkedin', form.linkedin)
    formData.append('github', form.github)
    formData.append('instagram', form.instagram)
    if (logo) formData.append('website_logo', logo)

    try {
      const { data } = await saveSettings(formData)
      if (data.success) {
        setSuccess('Settings saved successfully!')
      }
    } catch (err) {
      setError(getApiError(err))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner />

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-900">Site Settings</h2>
      <p className="mt-1 text-slate-600">Configure your website appearance</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Alert type="success" message={success} onClose={() => setSuccess('')} />
        <Alert type="error" message={error} onClose={() => setError('')} />
        <Input label="Website Title" value={form.website_title} onChange={(e) => setForm({ ...form, website_title: e.target.value })} required />
        <Textarea label="Footer Description" value={form.footer_description} onChange={(e) => setForm({ ...form, footer_description: e.target.value })} required rows={4} />
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Website Logo</label>
          <input type="file" accept="image/jpeg,image/png" onChange={handleLogoChange} className="text-sm" />
          {preview && <img src={preview} alt="Logo preview" className="mt-3 h-16 w-16 rounded object-cover" />}
        </div>

        <div className="border-t border-slate-200 pt-4">
          <h3 className="text-sm font-semibold text-slate-900">Social Links</h3>
          <p className="mt-1 text-xs text-slate-500">Shown in the website footer when provided.</p>
          <div className="mt-4 space-y-4">
            <Input
              label="LinkedIn URL"
              type="url"
              placeholder="https://linkedin.com/in/yourprofile"
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
            />
            <Input
              label="GitHub URL"
              type="url"
              placeholder="https://github.com/yourusername"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
            />
            <Input
              label="Instagram URL"
              type="url"
              placeholder="https://instagram.com/yourusername"
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            />
          </div>
        </div>

        <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Settings'}</Button>
      </form>
    </div>
  )
}
