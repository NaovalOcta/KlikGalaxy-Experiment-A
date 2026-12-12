import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronDown, ChevronRight, ListFilter, PackageSearch, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'
import { categories, productsInCategory, searchProducts } from './catalog'
import type { Category, Product, Subcategory } from './catalog'
import { FilterPanel } from './FilterPanel'
import { filterProducts, formatRupiah, parsePrices } from './filters'
import type { Filters } from './filters'
import { ProductCard } from './ProductCard'
import { subcategoryLabels } from './storefront'

type Context = { kind: 'search'; query: string } | {
  kind: 'category'; category?: Category; subcategory?: Subcategory
}

const filterKeys = ['min', 'max', 'brand'] as const

function ProductListing({ context, base }: { context: Context; base: readonly Product[] }) {
  const [params, setParams] = useSearchParams()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const resultsRef = useRef<HTMLHeadingElement>(null)
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const isSearch = context.kind === 'search'
  const query = isSearch ? context.query : ''
  const category = !isSearch ? context.category : undefined
  const subcategory = !isSearch ? context.subcategory : undefined
  const categoryPath = category ? `/kategori/${category.id}` : ''
  const title = isSearch ? (query ? `Hasil pencarian “${query}”` : 'Pencarian produk')
    : subcategory?.label ?? category?.label ?? 'Kategori tidak ditemukan'

  useEffect(() => {
    document.title = `${title} · KlikGalaxy`
    headingRef.current?.focus({ preventScroll: true })
  }, [title])

  const brandLabels = new Map<string, string>()
  for (const product of base) {
    if (product.brand_id && product.brand) brandLabels.set(product.brand_id, product.brand)
  }
  const brands = Array.from(brandLabels, ([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label, 'id'))
  const selectedBrand = params.get('brand') ?? ''
  const range = parsePrices(params.get('min') ?? '', params.get('max') ?? '')
  const filters: Filters = {
    ...('prices' in range ? range.prices : {}),
    brand: brandLabels.has(selectedBrand) ? selectedBrand : undefined,
  }
  const results = filterProducts(base, filters)
  const chips = [
    { key: 'min', label: filters.min === undefined ? '' : `Min. ${formatRupiah(filters.min)}` },
    { key: 'max', label: filters.max === undefined ? '' : `Maks. ${formatRupiah(filters.max)}` },
    { key: 'brand', label: filters.brand ? `Merek ${brandLabels.get(filters.brand)}` : '' },
  ] as const
  const active = chips.filter(({ label }) => label)

  function apply(nextFilters: Filters) {
    const next = new URLSearchParams(params)
    for (const key of filterKeys) {
      const value = nextFilters[key]
      if (value === undefined) next.delete(key)
      else next.set(key, String(value))
    }
    if (next.toString() !== params.toString()) {
      setParams(next, { preventScrollReset: true })
    }
    resultsRef.current?.focus({ preventScroll: true })
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ block: 'nearest' }))
  }

  function applyFromPanel(nextFilters: Filters) {
    setFiltersExpanded(false)
    apply(nextFilters)
  }

  return (
    <main id="konten" className="shell listing-page" tabIndex={-1}>
      <div className="listing-navigation">
        <Link className="back-link" to={isSearch ? '/' : '/#kategori'}>
          <ArrowLeft size={17} aria-hidden="true" />{isSearch ? 'Kembali ke beranda' : 'Kembali ke kategori beranda'}
        </Link>
        {subcategory && category && (
          <nav className="breadcrumb" aria-label="Lokasi kategori">
            <Link to={categoryPath}>{category.label}</Link><ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{subcategory.label}</span>
          </nav>
        )}
      </div>

      <header className="listing-header">
        <h1 ref={headingRef} tabIndex={-1}>{title}</h1>
        {category && category.children.length > 0 && (
          <nav className="subcategory-nav" aria-label={`Subkategori ${category.label}`}>
            {subcategory ? <Link to={categoryPath}>Semua {category.label}</Link>
              : <span aria-current="page">Semua {category.label}</span>}
            {category.children.map((child) => child.id === subcategory?.id
              ? <span aria-current="page" key={child.id}>{child.label}</span>
              : <Link to={`${categoryPath}/${child.id}`} key={child.id}>{child.label}</Link>)}
          </nav>
        )}
      </header>

      <div className={`listing-layout ${base.length ? 'listing-with-filters' : ''}`}>
        {base.length > 0 && (
          <div className="filter-controls" data-expanded={filtersExpanded}>
            <button
              type="button"
              className="filter-toggle"
              aria-controls="filter-produk"
              aria-expanded={filtersExpanded}
              onClick={() => setFiltersExpanded(!filtersExpanded)}
            >
              <SlidersHorizontal size={18} aria-hidden="true" />
              Filter produk
              <ChevronDown size={18} className="filter-chevron" aria-hidden="true" />
            </button>
            <FilterPanel key={params.toString()} filters={filters} brands={brands} onApply={applyFromPanel} />
          </div>
        )}
        <section className="results" aria-labelledby="judul-hasil">
          <div className="results-heading">
            <div role="status">
              <h2 id="judul-hasil" ref={resultsRef} tabIndex={-1}>
                {results.length} produk{active.length ? ` dari ${base.length}` : ''}
              </h2>
            </div>
            {results.length > 0 && <p>Visual produk berupa ilustrasi representatif.</p>}
          </div>
          {active.length > 0 && (
            <div className="active-filters" role="group" aria-label="Filter aktif">
              <span className="active-filters-label">Filter aktif</span>
              {active.map(({ key, label }) => (
                <button type="button" className="filter-chip" key={key} onClick={() => apply({ ...filters, [key]: undefined })} aria-label={`Hapus filter ${label}`}>
                  {label}<X size={14} aria-hidden="true" />
                </button>
              ))}
              <button type="button" className="text-button" onClick={() => apply({})}>Hapus semua filter</button>
            </div>
          )}

          {results.length ? (
            <ul className="product-grid" aria-label="Daftar produk">
              {results.map((product, index) => (
                <li key={product.id}>
                  <ProductCard product={product}
                    categoryLabel={subcategoryLabels.get(product.subcategory_id ?? '') ?? product.product_type}
                    eager={index < 4}
                    focusId={isSearch
                      ? `product-card-search-${product.id}`
                      : `product-card-category-${category?.id ?? 'unknown'}-${subcategory?.id ?? 'all'}-${product.id}`} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                {base.length > 0 ? <ListFilter aria-hidden="true" /> : (isSearch ? <SearchX aria-hidden="true" /> : <PackageSearch aria-hidden="true" />)}
              </span>
              {base.length > 0 ? (
                <>
                  <h3>Tidak ada produk yang cocok dengan filter</h3>
                  <p>Ubah rentang harga atau merek, atau hapus filter untuk melihat daftar awal.</p>
                  <button type="button" className="button button-secondary" onClick={() => apply({})}>Hapus filter dan lihat produk</button>
                </>
              ) : isSearch ? (
                <>
                  <h3>{query ? 'Kata kunci tidak menemukan produk' : 'Masukkan kata kunci'}</h3>
                  <p>Coba nama, merek, jenis, atau model produk.</p>
                  <button type="button" className="button button-secondary" onClick={() => document.getElementById('kata-kunci')?.focus()}>Ubah kata kunci</button>
                </>
              ) : (
                <>
                  <h3>{category ? 'Belum ada produk di kategori ini' : 'Kategori ini tidak tersedia'}</h3>
                  <p>Pilih kelompok produk lain dari daftar kategori di beranda.</p>
                  <Link className="button button-secondary" to="/#kategori">Jelajahi kategori</Link>
                </>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export function SearchPage() {
  const [params] = useSearchParams()
  const query = params.get('q')?.trim() ?? ''
  return <ProductListing key={query} context={{ kind: 'search', query }} base={searchProducts(query)} />
}

export function CategoryPage() {
  const { categoryId, subcategoryId } = useParams()
  const category = categories.find(({ id }) => id === categoryId)
  const subcategory = category?.children.find(({ id }) => id === subcategoryId)
  const validCategory = subcategoryId && !subcategory ? undefined : category
  return (
    <ProductListing
      key={`${categoryId}/${subcategoryId ?? ''}`}
      context={{ kind: 'category', category: validCategory, subcategory }}
      base={validCategory ? productsInCategory(validCategory, subcategory) : []}
    />
  )
}
