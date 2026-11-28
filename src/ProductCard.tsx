import { useState } from 'react'
import type { Product } from './catalog'
import { formatRupiah } from './filters'
import { assets, assetUrl, mappedProductVisuals, subcategoryFallbacks } from './storefront'

function ProductImage({ product, categoryLabel, eager }: { product: Product; categoryLabel: string; eager: boolean }) {
  const visual = mappedProductVisuals.get(product.id)
  const assetIds = [...new Set([
    visual?.primary_asset_id,
    visual?.fallback_asset_id,
    subcategoryFallbacks.get(product.subcategory_id ?? ''),
  ])].filter((id): id is string => Boolean(id && assets.has(id)))
  const [attempt, setAttempt] = useState(0)
  const asset = assets.get(assetIds[attempt])
  const isPrimary = asset?.asset_id === visual?.primary_asset_id

  if (!asset) return <span className="product-image-unavailable">Ilustrasi tidak tersedia</span>

  return (
    <img key={asset.asset_id} src={assetUrl(asset)} width={asset.width} height={asset.height}
      loading={eager ? 'eager' : 'lazy'} decoding="async"
      alt={isPrimary && visual ? visual.alt_text : `Ilustrasi jenis produk ${categoryLabel}`}
      onError={() => setAttempt(attempt + 1)} />
  )
}

export function ProductCard({ product, categoryLabel, eager = false }: {
  product: Product
  categoryLabel: string
  eager?: boolean
}) {
  return (
    <article className="product-card">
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
    </article>
  )
}
