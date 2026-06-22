import { Navigate, Routes, Route } from 'react-router-dom'
import PublicShell from './pages/public/PublicShell'
import Home from './pages/public/Home'
import CategoryPage from './pages/public/CategoryPage'
import ArticlePage from './pages/public/ArticlePage'
import SearchPage from './pages/public/SearchPage'
import AuthorPage from './pages/public/AuthorPage'
import NotFound from './pages/public/NotFound'
import AdminLayout from './components/layout/AdminLayout'
import { ProtectedRoute, AdminOnlyRoute, GuestRoute } from './components/layout/ProtectedRoute'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import NewsList from './pages/admin/NewsList'
import NewsForm from './pages/admin/NewsForm'
import CategoriesPage from './pages/admin/CategoriesPage'
import UsersPage from './pages/admin/UsersPage'
import CommentsPage from './pages/admin/CommentsPage'
import SettingsPage from './pages/admin/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicShell />}>
        <Route index element={<Home />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="article/:id" element={<ArticlePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="author/:id" element={<AuthorPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<GuestRoute><AdminLogin /></GuestRoute>} />

      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="news" element={<NewsList />} />
        <Route path="news/new" element={<NewsForm />} />
        <Route path="news/:id/edit" element={<NewsForm />} />
        <Route path="categories" element={<AdminOnlyRoute><CategoriesPage /></AdminOnlyRoute>} />
        <Route path="users" element={<AdminOnlyRoute><UsersPage /></AdminOnlyRoute>} />
        <Route path="comments" element={<CommentsPage />} />
        <Route path="settings" element={<AdminOnlyRoute><SettingsPage /></AdminOnlyRoute>} />
      </Route>
    </Routes>
  )
}
