import { Cable, HardDrive, Laptop, Layers, Package } from 'lucide-react'
import type { Product } from './catalog'
import { formatRupiah } from './filters'

const visualByType = {
  laptop: Laptop,
  ssd: HardDrive,
  'kabel-daya': Cable,
  'dudukan-laptop': Layers,
}

export function ProductCard({ product, categoryLabel }: { product: Product; categoryLabel: string }) {
  const Visual = visualByType[product.product_type_id as keyof typeof visualByType] ?? Package

  return (
    <article className="product-card">
      <div className={`product-visual tone-${product.category_id}`} aria-hidden="true">
        <Visual size={59} strokeWidth={1.35} />
      </div>
      <div className="product-body">
        <p className="product-type">{categoryLabel}</p>
        <h3>{product.name}</h3>
        <p className="product-identity">
          {product.brand || 'Merek tidak tersedia'}
          {product.model && <> <span aria-hidden="true">·</span> {product.model}</>}
        </p>
        <p className="product-price"><span>Harga simulasi</span><strong>{formatRupiah(product.price_idr)}</strong></p>
      </div>
    </article>
  )
}
