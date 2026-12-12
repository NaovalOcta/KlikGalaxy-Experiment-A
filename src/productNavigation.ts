import { categories, getProductById, products } from './catalog'

const appOrigin = 'https://klikgalaxy.invalid'
const pageEntries = new Map<string, PageEntryMemory>()
const maxRememberedEntries = 40

export interface ProductOrigin {
  version: 1
  location: string
  entryKey: string
  entryIndex: number
  productId: string
  focusId: string
}

export interface PageEntryMemory {
  location: string
  entryKey: string
  entryIndex: number
  scrollX: number
  scrollY: number
  focusId: string
}

export interface RouterLocationSnapshot {
  pathname: string
  search: string
  hash: string
  key: string
}

function locationString(location: Pick<RouterLocationSnapshot, 'pathname' | 'search' | 'hash'>) {
  return `${location.pathname}${location.search}${location.hash}`
}

function validFilters(url: URL, allowed: ReadonlySet<string>) {
  const seen = new Set<string>()
  for (const key of url.searchParams.keys()) {
    if (!allowed.has(key) || seen.has(key)) return false
    seen.add(key)
  }

  const readPrice = (key: 'min' | 'max') => {
    if (!url.searchParams.has(key)) return undefined
    const value = url.searchParams.get(key) ?? ''
    if (!/^\d+$/.test(value)) return null
    const price = Number(value)
    return Number.isSafeInteger(price) ? price : null
  }
  const minimum = readPrice('min')
  const maximum = readPrice('max')
  if (minimum === null || maximum === null) return false
  if (minimum !== undefined && maximum !== undefined && minimum > maximum) return false

  const brand = url.searchParams.get('brand')
  if (brand && !products.some((product) => product.brand_id === brand)) return false
  return true
}

export function isSafeAppLocation(location: string): boolean {
  if (!location || location.trim() !== location || !location.startsWith('/') || location.startsWith('//') || location.includes('\\')) {
    return false
  }
  const rawPath = location.split(/[?#]/, 1)[0] ?? ''
  try {
    if (rawPath.split('/').some((segment) => {
      const decoded = decodeURIComponent(segment)
      return decoded === '.' || decoded === '..'
    })) return false
  } catch {
    return false
  }

  let url: URL
  try {
    url = new URL(location, appOrigin)
  } catch {
    return false
  }
  if (url.origin !== appOrigin || url.username || url.password) return false

  if (url.pathname === '/') return !url.search && (url.hash === '' || url.hash === '#kategori')
  if (url.pathname === '/cari') {
    return !url.hash && validFilters(url, new Set(['q', 'min', 'max', 'brand']))
  }

  const parent = url.pathname.match(/^\/kategori\/([a-z0-9-]+)$/)
  if (parent) {
    return !url.hash && categories.some((category) => category.id === parent[1]) &&
      validFilters(url, new Set(['min', 'max', 'brand']))
  }

  const child = url.pathname.match(/^\/kategori\/([a-z0-9-]+)\/([a-z0-9-]+)$/)
  if (child) {
    const category = categories.find((item) => item.id === child[1])
    return !url.hash && Boolean(category?.children.some((item) => item.id === child[2])) &&
      validFilters(url, new Set(['min', 'max', 'brand']))
  }

  const product = url.pathname.match(/^\/produk\/([a-z0-9-]+)$/)
  return Boolean(product && !url.search && !url.hash && getProductById(product[1]))
}

export function isSafeProductOrigin(value: unknown): value is ProductOrigin {
  if (typeof value !== 'object' || value === null) return false
  const origin = value as Partial<ProductOrigin>
  return origin.version === 1 &&
    typeof origin.location === 'string' && isSafeAppLocation(origin.location) &&
    typeof origin.entryKey === 'string' && /^[A-Za-z0-9._:-]{1,128}$/.test(origin.entryKey) &&
    typeof origin.entryIndex === 'number' && Number.isSafeInteger(origin.entryIndex) && origin.entryIndex >= 0 &&
    typeof origin.productId === 'string' && Boolean(getProductById(origin.productId)) &&
    typeof origin.focusId === 'string' && /^product-card-[a-z0-9-]{1,180}$/.test(origin.focusId)
}

export function canRestoreProductEntry(
  memory: PageEntryMemory | undefined,
  entryKey: string,
  location: string,
): memory is PageEntryMemory {
  return Boolean(memory && memory.entryKey === entryKey && memory.location === location &&
    Number.isSafeInteger(memory.entryIndex) && memory.entryIndex >= 0 &&
    Number.isFinite(memory.scrollX) && memory.scrollX >= 0 &&
    Number.isFinite(memory.scrollY) && memory.scrollY >= 0 &&
    typeof memory.focusId === 'string' && /^product-card-[a-z0-9-]{1,180}$/.test(memory.focusId))
}

export function canReturnToProductOrigin(
  value: unknown,
  memory: PageEntryMemory | undefined,
  currentProductId: string,
  currentHistoryIndex: number | undefined,
): value is ProductOrigin {
  return isSafeProductOrigin(value) &&
    value.productId === currentProductId &&
    currentHistoryIndex === value.entryIndex + 1 &&
    canRestoreProductEntry(memory, value.entryKey, value.location) &&
    memory.entryIndex === value.entryIndex && memory.focusId === value.focusId
}

export function createProductOrigin(
  location: RouterLocationSnapshot,
  productId: string,
  focusId: string,
): ProductOrigin | undefined {
  const entryIndex = readCurrentHistoryIndex()
  const entryKey = location.key
  const href = locationString(location)
  if (entryIndex === undefined || !entryKey || !getProductById(productId) || !isSafeAppLocation(href) ||
    !/^product-card-[a-z0-9-]{1,180}$/.test(focusId)) return undefined

  return { version: 1, location: href, entryKey, entryIndex, productId, focusId }
}

export function readCurrentHistoryIndex(): number | undefined {
  const state = window.history.state as { idx?: unknown } | null
  return typeof state?.idx === 'number' && Number.isSafeInteger(state.idx) && state.idx >= 0
    ? state.idx
    : undefined
}

export function historyEntryMatches(
  value: unknown,
  entryKey: string,
  entryIndex: number,
): boolean {
  if (typeof value !== 'object' || value === null) return false
  const state = value as { idx?: unknown; key?: unknown }
  const currentKey = state.key ?? (state.idx === 0 ? 'default' : undefined)
  return state.idx === entryIndex && currentKey === entryKey
}

export function rememberProductOrigin(origin: ProductOrigin): boolean {
  if (!isSafeProductOrigin(origin)) return false
  const href = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (href !== origin.location || !historyEntryMatches(window.history.state, origin.entryKey, origin.entryIndex)) return false

  const memory: PageEntryMemory = {
    location: origin.location,
    entryKey: origin.entryKey,
    entryIndex: origin.entryIndex,
    scrollX: Math.max(0, window.scrollX),
    scrollY: Math.max(0, window.scrollY),
    focusId: origin.focusId,
  }
  pageEntries.delete(origin.entryKey)
  pageEntries.set(origin.entryKey, memory)
  while (pageEntries.size > maxRememberedEntries) {
    const oldest = pageEntries.keys().next().value
    if (oldest === undefined) break
    pageEntries.delete(oldest)
  }
  return true
}

export function readProductEntry(entryKey: string, location: string): PageEntryMemory | undefined {
  const memory = pageEntries.get(entryKey)
  return canRestoreProductEntry(memory, entryKey, location) ? memory : undefined
}

export function productOriginLabel(origin: ProductOrigin) {
  const pathname = new URL(origin.location, appOrigin).pathname
  if (pathname === '/') return 'Kembali ke Beranda'
  if (pathname === '/cari') return 'Kembali ke hasil pencarian'
  if (pathname.startsWith('/kategori/')) return 'Kembali ke daftar kategori'
  return 'Kembali ke produk sebelumnya'
}
