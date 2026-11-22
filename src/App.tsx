import { useLayoutEffect } from 'react'
import { Zap } from 'lucide-react'
import { createBrowserRouter, Link, Navigate, Outlet, useLocation } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { HomePage } from './HomePage'
import { CategoryPage, SearchPage } from './ListingPage'

function Layout() {
  const { pathname, hash, search } = useLocation()
  const onHome = pathname === '/'
  const query = pathname === '/cari' ? new URLSearchParams(search).get('q') : null

  useLayoutEffect(() => {
    document.getElementById(hash.slice(1))?.scrollIntoView()
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash, query])

  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <header className="site-header">
        <div className="shell header-inner flex items-center justify-between">
          <Link to="/" className="wordmark" aria-label="KlikGalaxy, beranda">
            <span className="brand-icon"><Zap aria-hidden="true" size={21} fill="currentColor" /></span>
            <span>Klik<span>Galaxy</span><small>Galaxy Solusindo</small></span>
          </Link>
          <nav aria-label="Navigasi utama" className="main-nav flex items-center">
            <Link to="/" aria-current={onHome && !hash ? 'page' : undefined}>Beranda</Link>
            <Link to="/#kategori" aria-current={onHome && hash === '#kategori' ? 'location' : undefined}>Kategori</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span className="font-bold text-slate-900">KlikGalaxy</span>
          <span>Galaxy Solusindo · Katalog simulasi</span>
        </div>
      </footer>
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cari', element: <SearchPage /> },
      { path: 'kategori/:categoryId/:subcategoryId?', element: <CategoryPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
