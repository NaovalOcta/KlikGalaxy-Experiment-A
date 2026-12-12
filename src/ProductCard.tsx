import type { MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import type { Product } from './catalog'
import { formatRupiah } from './filters'
import { ProductImage } from './ProductImage'
import { createProductOrigin, rememberProductOrigin } from './productNavigation'

export function ProductCard({ product, categoryLabel, eager = false, focusId }: {
  product: Product
  categoryLabel: string
  eager?: boolean
  focusId: string
}) {
  const location = useLocation()
  const origin = createProductOrigin(location, product.id, focusId)

  function rememberOrigin(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (origin) rememberProductOrigin(origin)
  }

  return (
    <article className="product-card" data-product-id={product.id}>
      <Link
        className="product-card-link"
        to={`/produk/${encodeURIComponent(product.id)}`}
        state={origin ? { productOrigin: origin } : undefined}
        id={focusId}
        data-product-focus-id={focusId}
        data-product-id={product.id}
        aria-label={`Lihat detail ${product.name}`}
        onClick={rememberOrigin}
      >
        <div className="product-visual">
          <ProductImage key={product.id} product={product} categoryLabel={categoryLabel} eager={eager} />
          <span className="visual-disclosure">Ilustrasi produk</span>
        </div>
        <div className="product-body">
          <p className="product-type">{categoryLabel}</p>
          <h3>{product.name}</h3>
          <p className="product-identity">
            {product.brand || product.model || 'Merek tidak tersedia'}
            {product.brand && product.model && <> <span aria-hidden="true">·</span> {product.model}</>}
          </p>
          <p className="product-price"><strong>{formatRupiah(product.price_idr)}</strong><span>Harga simulasi</span></p>
        </div>
      </Link>
    </article>
  )
}
