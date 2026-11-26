import { useLayoutEffect } from 'react'
import { Zap } from 'lucide-react'
import { createBrowserRouter, Link, Navigate, Outlet, useLocation } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { HomePage } from './HomePage'
import { CategoryPage, SearchPage } from './ListingPage'

function Layout() {
  const { pathname, hash, search } = useLocation()
  const onHome = pathname === '/'
  const onCategory = pathname.startsWith('/kategori/') || (onHome && hash === '#kategori')
  const query = pathname === '/cari' ? new URLSearchParams(search).get('q') : null

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    if (hash === '#kategori') {
      const target = document.getElementById('kategori')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    }
  }, [pathname, hash, query])

  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="wordmark" aria-label="KlikGalaxy, beranda">
            <span className="brand-icon"><Zap aria-hidden="true" size={21} fill="currentColor" /></span>
            <span>Klik<span>Galaxy</span><small>Galaxy Solusindo</small></span>
          </Link>
          <nav aria-label="Navigasi utama" className="main-nav">
            <Link to="/" aria-current={onHome && !hash ? 'page' : undefined}>Beranda</Link>
            <Link to="/#kategori" aria-current={onCategory ? 'location' : undefined}>Kategori</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span className="footer-brand">KlikGalaxy</span>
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
