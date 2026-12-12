import { categories, type Category, type Product } from './catalog'

export interface ProductSpecification {
  key: string
  label: string
  values: readonly string[]
  value?: string
}

export interface SimilarProductSelection {
  products: Product[]
  taxonomyConflicts: Product[]
}

const keyPriority: Readonly<Record<string, readonly string[]>> = {
  laptop: ['processor', 'memory', 'storage', 'display', 'graphics'],
  ssd: ['capacity', 'interface', 'form_factor', 'performance'],
  'kabel-daya': ['connector', 'length', 'power', 'compatibility', 'material'],
  'dudukan-laptop': ['compatibility', 'feature', 'material'],
}

const detailOrder: Readonly<Record<string, readonly string[]>> = {
  laptop: ['processor', 'memory', 'storage', 'graphics', 'display', 'keyboard', 'ports', 'wireless', 'webcam',
    'speakers', 'battery', 'operating_system_and_software', 'warranty', 'weight_listing', 'variant_color'],
  ssd: ['capacity', 'form_factor', 'interface', 'performance'],
  'kabel-daya': ['length', 'power', 'connector', 'compatibility', 'material'],
  'dudukan-laptop': ['feature', 'compatibility', 'material'],
}

const labels: Readonly<Record<string, string>> = {
  processor: 'Prosesor', memory: 'RAM', storage: 'Penyimpanan', display: 'Layar', graphics: 'Grafis',
  capacity: 'Kapasitas', interface: 'Antarmuka', form_factor: 'Form factor', performance: 'Performa',
  connector: 'Konektor', length: 'Panjang kabel', power: 'Daya', compatibility: 'Kompatibilitas',
  feature: 'Fitur', material: 'Material', ports: 'Port', wireless: 'Konektivitas nirkabel',
  keyboard: 'Keyboard', webcam: 'Webcam', speakers: 'Speaker', battery: 'Baterai',
  operating_system_and_software: 'Sistem operasi dan perangkat lunak', warranty: 'Garansi',
  weight_listing: 'Berat pada listing', variant_color: 'Warna varian',
}

const nonTechnicalSpecificationKeys = new Set([
  'brand', 'brand_id', 'category_id', 'captured_at', 'media', 'model', 'name', 'primary_image', 'product_id',
  'product_type', 'product_type_id', 'price_idr', 'related_to_type_ids', 'source_category', 'source_product_id',
  'source_product_url', 'source_subcategory', 'source_url', 'subcategory_id', 'verification_scope',
  'verification_status',
])

const compareIds = (left: Product, right: Product) => left.id < right.id ? -1 : left.id > right.id ? 1 : 0

function valuesOf(value: unknown): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : []
  if (Array.isArray(value)) return value.flatMap(valuesOf)
  if (value === null || value === undefined) return []
  if (typeof value === 'number' || typeof value === 'boolean') return [String(value)]
  if (typeof value === 'object') {
    try {
      const serialized = JSON.stringify(value)
      return serialized === undefined ? [] : [serialized]
    } catch {
      return []
    }
  }
  return []
}

function labelFor(key: string) {
  return labels[key] ?? key.split('_').filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1)).join(' ')
}

function specificationsFromKeys(keys: readonly string[], specifications: Readonly<Record<string, unknown>>): ProductSpecification[] {
  return keys.flatMap((key) => {
    if (nonTechnicalSpecificationKeys.has(key)) return []
    const values = valuesOf(specifications[key])
    return values.length ? [{ key, label: labelFor(key), values }] : []
  })
}

export function keySpecifications(
  productTypeId: string,
  specifications: Readonly<Record<string, unknown>>,
): ProductSpecification[] {
  return specificationsFromKeys(keyPriority[productTypeId] ?? [], specifications)
    .slice(0, 4)
    .map((specification) => ({ ...specification, value: specification.values.join(', ') }))
}

export function detailedSpecifications(
  productTypeId: string,
  specifications: Readonly<Record<string, unknown>>,
): ProductSpecification[] {
  const preferred = detailOrder[productTypeId] ?? []
  const remaining = Object.keys(specifications)
    .filter((key) => !preferred.includes(key) && !nonTechnicalSpecificationKeys.has(key))
    .sort()
  return specificationsFromKeys([...preferred, ...remaining], specifications)
}

function usableSubcategoryId(product: Product) {
  return typeof product.subcategory_id === 'string' && product.subcategory_id.trim()
    ? product.subcategory_id
    : undefined
}

function uniqueProducts(records: readonly Product[]) {
  const byId = new Map<string, Product>()
  for (const product of records) {
    if (!byId.has(product.id)) byId.set(product.id, product)
  }
  return [...byId.values()].sort(compareIds)
}

export function findSimilarTaxonomyConflicts(current: Product, records: readonly Product[]): Product[] {
  const subcategoryId = usableSubcategoryId(current)
  if (!subcategoryId) return []

  return uniqueProducts(records).filter((product) =>
    product.id !== current.id && product.subcategory_id === subcategoryId &&
    product.product_type_id !== current.product_type_id,
  )
}

export function selectSimilarProductSet(current: Product, records: readonly Product[]): SimilarProductSelection {
  const stable = uniqueProducts(records)
  const subcategoryId = usableSubcategoryId(current)
  const sameType = stable.filter((product) =>
    product.id !== current.id && product.product_type_id === current.product_type_id,
  )
  const firstTier = subcategoryId
    ? sameType.filter((product) => product.subcategory_id === subcategoryId)
    : []
  const secondTier = sameType.filter((product) => !subcategoryId || product.subcategory_id !== subcategoryId)

  return {
    products: [...firstTier, ...secondTier].slice(0, 4),
    taxonomyConflicts: findSimilarTaxonomyConflicts(current, stable),
  }
}

export function selectSimilarProducts(current: Product, records: readonly Product[]): Product[] {
  return selectSimilarProductSet(current, records).products
}

export function productCategoryPath(product: Product, categoryList: readonly Category[] = categories): string {
  const parent = categoryList.find((category) => category.id === product.category_id)
  const subcategoryId = usableSubcategoryId(product)
  const child = parent?.children.find((subcategory) => subcategory.id === subcategoryId)
  if (parent && child) return `/kategori/${encodeURIComponent(parent.id)}/${encodeURIComponent(child.id)}`
  if (parent) return `/kategori/${encodeURIComponent(parent.id)}`
  return '/'
}

export function similarProductsCategoryPath(
  current: Product,
  similar: readonly Product[],
  categoryList: readonly Category[] = categories,
): string | undefined {
  if (!similar.length) return undefined

  const parent = categoryList.find((category) => category.id === current.category_id)
  const subcategoryId = usableSubcategoryId(current)
  const sameSubcategory = parent?.children.some((child) => child.id === subcategoryId) &&
    similar.every((product) => product.category_id === current.category_id && product.subcategory_id === subcategoryId)
  if (sameSubcategory) return productCategoryPath(current, categoryList)

  const sameParent = Boolean(parent) && similar.every((product) => product.category_id === current.category_id)
  if (sameParent) return `/kategori/${encodeURIComponent(current.category_id)}`
  return undefined
}
