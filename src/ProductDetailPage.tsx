import { useEffect } from 'react'
import { ArrowLeft, PackageSearch } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { categories, getProductById, products } from './catalog'
import { detailedSpecifications, findSimilarTaxonomyConflicts, keySpecifications, productCategoryPath, selectSimilarProducts, similarProductsCategoryPath } from './productDetail'
import { formatRupiah } from './filters'
import { ProductCard } from './ProductCard'
import { ProductImage } from './ProductImage'
import { canReturnToProductOrigin, isSafeProductOrigin, productOriginLabel, readCurrentHistoryIndex, readProductEntry } from './productNavigation'
import { subcategoryLabels } from './storefront'

export function ProductDetailPage() {
  const { productId = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const product = getProductById(productId)
  const originValue = (location.state as { productOrigin?: unknown } | null)?.productOrigin
  const origin = isSafeProductOrigin(originValue) ? originValue : undefined
  const entry = origin ? readProductEntry(origin.entryKey, origin.location) : undefined
  const hasReturn = Boolean(product && canReturnToProductOrigin(originValue, entry, product.id, readCurrentHistoryIndex()))

  useEffect(() => {
    document.title = product ? `${product.name} · KlikGalaxy` : 'Produk tidak ditemukan · KlikGalaxy'
  }, [product])

  if (!product) {
    return (
      <main id="konten" className="shell product-not-found" tabIndex={-1}>
        <section className="product-not-found-panel" aria-labelledby="product-not-found-title">
          <PackageSearch size={30} aria-hidden="true" />
          <h1 id="product-not-found-title">Produk tidak ditemukan</h1>
          <p>Produk yang diminta tidak tersedia di katalog prototipe ini.</p>
          <div className="product-not-found-actions">
            <Link className="button button-primary" to="/">Beranda</Link>
            <Link className="button button-secondary" to="/cari">Cari produk</Link>
          </div>
        </section>
      </main>
    )
  }

  const category = categories.find(({ id }) => id === product.category_id)
  const subcategory = category?.children.find(({ id }) => id === product.subcategory_id)
  const keySpecs = keySpecifications(product.product_type_id, product.specifications)
  const detailSpecs = detailedSpecifications(product.product_type_id, product.specifications)
  const similar = selectSimilarProducts(product, products)
  const taxonomyConflicts = findSimilarTaxonomyConflicts(product, products)
  const seeAllPath = similarProductsCategoryPath(product, similar)

  return (
    <main id="konten" className="shell product-detail-page" tabIndex={-1} data-product-id={product.id}>
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link to="/">Beranda</Link></li>
          {category && <li><Link to={`/kategori/${encodeURIComponent(category.id)}`}>{category.label}</Link></li>}
          {category && subcategory && (
            <li><Link to={`/kategori/${encodeURIComponent(category.id)}/${encodeURIComponent(subcategory.id)}`}>{subcategory.label}</Link></li>
          )}
          <li><span aria-current="page">Detail Produk</span></li>
        </ol>
      </nav>

      <div className="product-return-row">
        {hasReturn && origin
          ? <button className="back-link product-return" type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={17} aria-hidden="true" /> {productOriginLabel(origin)}
          </button>
          : <Link className="back-link product-return" to={productCategoryPath(product)}>
            <ArrowLeft size={17} aria-hidden="true" /> Kembali ke kategori
          </Link>}
      </div>

      <section className="product-overview" aria-labelledby="product-detail-title">
        <div className="product-detail-media">
          <ProductImage key={product.id} product={product} categoryLabel={subcategory?.label ?? product.product_type} eager />
          <span className="visual-disclosure">Ilustrasi produk</span>
        </div>
        <div className="product-overview-copy">
          <p className="product-identity">
            {product.brand || 'Merek tidak tersedia'}
            {product.model && <> · Model {product.model}</>}
          </p>
          <h1 id="product-detail-title">{product.name}</h1>
          <p className="product-category-line">
            {[category?.label, subcategory?.label].filter(Boolean).join(' · ')}
          </p>
          <div className="product-detail-price">
            <span>{formatRupiah(product.price_idr)}</span>
            <p>Harga simulasi</p>
          </div>
          <section className="key-specifications" aria-labelledby="key-specifications-title">
            <h2 id="key-specifications-title">Spesifikasi utama</h2>
            {keySpecs.length ? (
              <dl className="key-specification-grid">
                {keySpecs.map(({ key, label, value }) => (
                  <div className="key-specification" key={key} data-spec-key={key}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : <p className="specification-empty">Spesifikasi ringkas belum tersedia pada katalog.</p>}
          </section>
        </div>
      </section>

      <section className="product-detail-panel detailed-specifications" aria-labelledby="detailed-specifications-title">
        <h2 id="detailed-specifications-title">Spesifikasi lengkap</h2>
        {detailSpecs.length ? (
          <dl className="detailed-specification-list">
            {detailSpecs.map(({ key, label, values }) => (
              <div className="detailed-specification-row" key={key} data-spec-key={key}>
                <dt>{label}</dt>
                <dd>{values.length === 1
                  ? values[0]
                  : <ul>{values.map((value, index) => <li key={`${key}-${index}`}>{value}</li>)}</ul>}</dd>
              </div>
            ))}
          </dl>
        ) : <p className="specification-empty">Spesifikasi rinci belum tersedia pada katalog.</p>}
        <p className="specification-disclosure">Kelengkapan spesifikasi mengikuti data katalog yang tersedia.</p>
      </section>

      {taxonomyConflicts.length > 0 && (
        <p className="similar-products-warning" role="status">
          Beberapa produk tidak ditampilkan karena klasifikasi katalog perlu ditinjau.
        </p>
      )}

      {similar.length > 0 && (
        <section className="product-shelf similar-products" aria-labelledby="similar-products-title">
          <div className="section-heading section-heading-split">
            <h2 id="similar-products-title">Produk sejenis</h2>
            {seeAllPath && <Link className="shelf-link" to={seeAllPath}>Lihat semua</Link>}
          </div>
          <ul className="product-grid shelf-grid similar-products-grid" aria-label="Produk sejenis">
            {similar.map((item) => (
              <li key={item.id}>
                <ProductCard product={item}
                  categoryLabel={subcategoryLabels.get(item.subcategory_id ?? '') ?? item.product_type}
                  focusId={`product-card-similar-${product.id}-${item.id}`} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
