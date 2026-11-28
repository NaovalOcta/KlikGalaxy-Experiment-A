import type { Product } from './catalog'

export interface Filters {
  min?: number
  max?: number
  brand?: string
}

export function filterProducts(products: readonly Product[], { min, max, brand }: Filters) {
  return products.filter((product) =>
    (min === undefined || product.price_idr >= min) &&
    (max === undefined || product.price_idr <= max) &&
    (!brand || product.brand_id === brand),
  )
}

function parsePrice(input: string) {
  const digits = input.trim()
  if (!digits) return undefined
  const price = Number(digits)
  return /^\d+$/.test(digits) && Number.isSafeInteger(price) ? price : null
}

export type PriceError = { error: string; field: 'min' | 'max' }

export function parsePrices(minInput: string, maxInput: string):
  { prices: Pick<Filters, 'min' | 'max'> } | PriceError {
  const min = parsePrice(minInput)
  const max = parsePrice(maxInput)
  if (min === null || max === null) {
    return { field: min === null ? 'min' : 'max', error: 'Masukkan harga dalam angka bulat tanpa titik atau koma, mulai dari 0.' }
  }
  if (min !== undefined && max !== undefined && min > max) {
    return { field: 'max', error: 'Harga maksimum harus sama dengan atau lebih besar dari harga minimum.' }
  }
  return { prices: { min, max } }
}

const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })

export function formatRupiah(price: number) {
  return `Rp ${rupiah.format(price)}`
}
