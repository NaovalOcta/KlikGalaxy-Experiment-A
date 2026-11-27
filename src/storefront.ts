import assetManifest from '../supplemental-data/asset-manifest.json'
import categoryVisuals from '../supplemental-data/category-visuals.json'
import productVisuals from '../supplemental-data/product-visuals.json'
import collections from '../supplemental-data/homepage-collections.json'
import promotions from '../supplemental-data/simulated-promotions.json'
import { categories, products } from './catalog'

export const assets = new Map(assetManifest.assets.map((asset) => [asset.asset_id, asset]))
export const categoryArtwork = new Map(categoryVisuals.map((category) => [
  category.category_id, assets.get(category.asset_id),
]))
export const mappedProductVisuals = new Map(productVisuals.map((visual) => [visual.product_id, visual]))
export const subcategoryFallbacks = new Map(categoryVisuals.flatMap((category) =>
  category.subcategories.map((subcategory) => [subcategory.subcategory_id, subcategory.fallback_asset_id] as const),
))
export const subcategoryLabels = new Map(categories.flatMap((category) =>
  category.children.map((child) => [child.id, child.label] as const),
))

const productsById = new Map(products.map((product) => [product.id, product]))
export const productShelves = collections.map((shelf) => ({
  ...shelf,
  products: shelf.product_ids.flatMap((id) => {
    const product = productsById.get(id)
    return product ? [product] : []
  }),
}))

export const simulatedPromotions = [...promotions].sort((a, b) => a.display_order - b.display_order)

export function assetUrl(asset: NonNullable<ReturnType<typeof assets.get>>) {
  return `${import.meta.env.BASE_URL}${asset.relative_file_path}`
}
