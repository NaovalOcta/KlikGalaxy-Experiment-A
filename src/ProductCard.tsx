import type { Product } from './catalog'
import { formatRupiah } from './filters'
import { ProductIllustration } from './ProductIllustration'

export function ProductCard({ product, categoryLabel }: { product: Product; categoryLabel: string }) {
  const gaming = product.subcategory_id === 'laptop-gaming'

  return (
    <article className="product-card">
      <div className={`product-visual tone-${gaming ? 'gaming' : product.category_id}`} aria-hidden="true">
        <ProductIllustration type={product.product_type_id} gaming={gaming} />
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
    </article>
  )
}
