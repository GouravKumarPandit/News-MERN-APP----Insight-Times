import { useEffect, useState } from 'react'
import { getDashboard } from '../../api/endpoints'
import { getApiError } from '../../utils/helpers'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboard()
      .then(({ data }) => {
        if (data.success) setStats(data.data)
      })
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />
  if (error) return <Alert type="error" message={error} />

  const cards = [
    { label: 'Articles', value: stats?.article ?? 0, color: 'bg-blue-500' },
    { label: 'Categories', value: stats?.categories ?? 0, color: 'bg-green-500' },
    { label: 'Users', value: stats?.users ?? 0, color: 'bg-purple-500' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
      <p className="mt-1 text-slate-600">Overview of your news portal</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl bg-white p-6 shadow-sm">
            <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${card.color} text-white text-lg`}>
              {card.value}
            </div>
            <p className="mt-4 text-sm text-slate-500">{card.label}</p>
            <p className="text-3xl font-bold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
