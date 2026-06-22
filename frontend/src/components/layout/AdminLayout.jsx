import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/admin/news', label: 'Articles', icon: '📰' },
  { to: '/admin/categories', label: 'Categories', icon: '📁', adminOnly: true },
  { to: '/admin/comments', label: 'Comments', icon: '💬' },
  { to: '/admin/users', label: 'Users', icon: '👥', adminOnly: true },
  { to: '/admin/settings', label: 'Settings', icon: '⚙️', adminOnly: true },
]

export default function AdminLayout() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 z-30 w-64 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <span className="text-lg font-bold text-slate-900">Admin Panel</span>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.filter((item) => !item.adminOnly || isAdmin).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-accent text-white' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 p-4">
          <p className="truncate text-sm font-medium text-slate-900">{user?.fullname}</p>
          <p className="text-xs capitalize text-slate-500">{user?.role}</p>
          <Button variant="outline" className="mt-3 w-full" onClick={handleLogout}>Logout</Button>
        </div>
      </aside>

      <div className="ml-64 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <h1 className="text-lg font-semibold text-slate-900">News Management</h1>
          <a href="/" target="_blank" rel="noreferrer" className="text-sm text-accent hover:underline">
            View Site →
          </a>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
