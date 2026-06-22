import { Outlet } from 'react-router-dom'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import Sidebar from './Sidebar'

export default function PublicLayout({ setting, categories, latestNews }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader setting={setting} categories={categories} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div>
            <Outlet />
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <Sidebar latestNews={latestNews} categories={categories} />
            </div>
          </div>
        </div>
        <div className="mt-8 lg:hidden">
          <Sidebar latestNews={latestNews} categories={categories} />
        </div>
      </main>
      <SiteFooter setting={setting} />
    </div>
  )
}
