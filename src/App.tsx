import { useLayoutEffect, useRef } from 'react'
import { Zap } from 'lucide-react'
import { createBrowserRouter, Link, Navigate, Outlet, useLocation, useNavigationType } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { HomePage } from './HomePage'
import { CategoryPage, SearchPage } from './ListingPage'
import { ProductDetailPage } from './ProductDetailPage'
import { readProductEntry } from './productNavigation'
import { SearchForm } from './SearchForm'

function Layout() {
  const location = useLocation()
  const { pathname, hash, search, key } = location
  const navigationType = useNavigationType()
  const previousNavigation = useRef<{ pathname: string; hash: string; query: string | null } | null>(null)
  const onHome = pathname === '/'
  const onCategory = pathname.startsWith('/kategori/') || (onHome && hash === '#kategori')
  const query = pathname === '/cari' ? new URLSearchParams(search).get('q')?.trim() ?? '' : null
  const href = `${pathname}${search}${hash}`

  useLayoutEffect(() => {
    const previous = previousNavigation.current
    const standardNavigationChanged = !previous || previous.pathname !== pathname ||
      previous.hash !== hash || previous.query !== query
    previousNavigation.current = { pathname, hash, query }

    if (navigationType === 'POP') {
      const entry = readProductEntry(key, href)
      if (entry) {
        let secondFrame: number | undefined
        const firstFrame = window.requestAnimationFrame(() => {
          secondFrame = window.requestAnimationFrame(() => {
            document.getElementById(entry.focusId)?.focus({ preventScroll: true })
            window.scrollTo(entry.scrollX, entry.scrollY)
          })
        })
        return () => {
          window.cancelAnimationFrame(firstFrame)
          if (secondFrame !== undefined) window.cancelAnimationFrame(secondFrame)
        }
      }
    }

    if (!standardNavigationChanged) return
    if (!hash) {
      window.scrollTo(0, 0)
    } else if (hash === '#kategori') {
      const target = document.getElementById('kategori')
      target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    }
  }, [pathname, hash, query, key, href, navigationType])

  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="wordmark" aria-label="KlikGalaxy, beranda">
            <span className="brand-icon"><Zap aria-hidden="true" size={21} fill="currentColor" /></span>
            <span>Klik<span>Galaxy</span><small>Katalog komputer & IT</small></span>
          </Link>
          <SearchForm key={`${pathname}:${query ?? ''}`} initialQuery={query ?? ''} />
          <nav aria-label="Navigasi utama" className="main-nav">
            <Link to="/" aria-current={onHome && !hash ? 'page' : undefined}>Beranda</Link>
            <Link to="/#kategori" aria-current={onCategory ? 'location' : undefined}>Kategori</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <p className="footer-brand">Klik<span>Galaxy</span></p>
            <p>Katalog komputer & IT untuk prototipe akademik.</p>
          </div>
          <div>
            <p className="footer-title">Jelajahi katalog</p>
            <nav aria-label="Navigasi kaki halaman">
              <Link to="/">Beranda KlikGalaxy</Link>
              <Link to="/#kategori">Semua kategori</Link>
            </nav>
          </div>
          <div>
            <p className="footer-title">Tentang prototipe</p>
            <p>Harga dan promosi adalah simulasi. Gambar produk merupakan ilustrasi representatif.</p>
            <a href="https://klikgalaxy.com/">Situs Galaxy Solusindo</a>
          </div>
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
      { path: 'produk/:productId', element: <ProductDetailPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
