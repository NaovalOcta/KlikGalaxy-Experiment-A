import categoryData from '../shared-data/categories.json'
import productData from '../shared-data/products.json'

export const categories = categoryData.categories
  .map((category) => ({ ...category, children: [...category.children].sort((a, b) => a.order - b.order) }))
  .sort((a, b) => a.order - b.order)
export type Category = (typeof categories)[number]
export type Subcategory = Category['children'][number]

export interface Product {
  id: string
  name: string
  brand: string | null
  brand_id: string | null
  model: string | null
  product_type: string
  product_type_id: string
  category_id: string
  subcategory_id: string | null
  price_idr: number
  specifications: Readonly<Record<string, unknown>>
}

export const products: readonly Product[] = productData
const productsById = new Map(products.map((product) => [product.id, product]))

export function getProductById(productId: string): Product | undefined {
  return productsById.get(productId)
}

function normalize(value: string | null) {
  return (value ?? '').toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

const typeNames = new Map(categoryData.product_types.map((type) => [type.id, [type.label, ...type.aliases]]))
const searchIndex = products.map((product) => {
  const category = categories.find(({ id }) => id === product.category_id)
  const subcategory = category?.children.find(({ id }) => id === product.subcategory_id)
  const name = normalize(product.name)
  const model = normalize(product.model)
  const labels = [category?.label, subcategory?.label, ...(typeNames.get(product.product_type_id) ?? [])]
    .filter((label): label is string => Boolean(label)).map(normalize)

  return {
    product, name, model, labels,
    words: new Set([name, model, normalize(product.brand), ...labels].join(' ').split(' ')),
  }
})

const discoveryLabels = [...new Set(searchIndex.flatMap(({ labels }) => labels))]
  .sort((a, b) => b.length - a.length)

export function productsInCategory(category: Category, subcategory?: Subcategory) {
  return products.filter((product) =>
    product.category_id === category.id && (!subcategory || product.subcategory_id === subcategory.id),
  )
}

export function searchProducts(query: string): readonly Product[] {
  const term = normalize(query)
  if (!term) return []

  const words = term.split(' ')
  const intent = discoveryLabels.find((label) => ` ${term} `.includes(` ${label} `))

  return searchIndex.flatMap((entry) => {
    if (entry.name === term || entry.model === term) return [{ product: entry.product, score: 3 }]
    if (intent && !entry.labels.includes(intent)) return []
    if (!words.every((word) => entry.words.has(word))) return []
    const score = entry.labels.includes(term) || ` ${entry.name} `.includes(` ${term} `) ? 2 : 1
    return [{ product: entry.product, score }]
  }).sort((a, b) => b.score - a.score).map(({ product }) => product)
}
