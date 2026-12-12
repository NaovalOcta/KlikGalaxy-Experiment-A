import { useState } from 'react'
import type { Product } from './catalog'
import { assets, assetUrl, mappedProductVisuals, subcategoryFallbacks } from './storefront'

export function ProductImage({ product, categoryLabel, eager }: {
  product: Product
  categoryLabel: string
  eager: boolean
}) {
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
    <img key={asset.asset_id} data-asset-id={asset.asset_id}
      src={assetUrl(asset)} width={asset.width} height={asset.height}
      loading={eager ? 'eager' : 'lazy'} decoding="async"
      alt={isPrimary && visual ? visual.alt_text : `Ilustrasi jenis produk ${categoryLabel}`}
      onError={() => setAttempt((current) => Math.min(current + 1, assetIds.length))} />
  )
}
