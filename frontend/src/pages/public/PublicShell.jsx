import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import PublicLayout from '../../components/layout/PublicLayout'
import Spinner from '../../components/ui/Spinner'
import { getHome } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import Alert from '../../components/ui/Alert'

export default function PublicShell() {
  const [common, setCommon] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getHome()
      .then(({ data }) => {
        if (data.success) {
          setCommon({
            setting: data.data.setting,
            categories: data.data.categories || [],
            latestNews: data.data.latestNews || [],
          })
        }
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>
  if (error) return <div className="min-h-screen flex items-center justify-center p-4"><Alert type="error" message={error} /></div>

  return (
    <PublicLayout
      setting={common?.setting}
      categories={common?.categories}
      latestNews={common?.latestNews}
    />
  )
}
