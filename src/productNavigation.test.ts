import { describe, expect, it } from 'vitest'
import {
  canRestoreProductEntry,
  canReturnToProductOrigin,
  historyEntryMatches,
  isSafeAppLocation,
  isSafeProductOrigin,
} from './productNavigation'
import type { PageEntryMemory, ProductOrigin } from './productNavigation'

const origin: ProductOrigin = {
  version: 1,
  location: '/cari?q=laptop&min=10000000&max=10499000&brand=acer',
  entryKey: 'search-entry-key',
  entryIndex: 2,
  productId: 'kg-acer-al14-44p-r1xh',
  focusId: 'product-card-search-kg-acer-al14-44p-r1xh',
}

const memory: PageEntryMemory = {
  location: origin.location,
  entryKey: origin.entryKey,
  entryIndex: origin.entryIndex,
  scrollX: 0,
  scrollY: 684,
  focusId: origin.focusId,
}

describe('validasi riwayat PDP lokal', () => {
  it('mengizinkan hanya rute A dan filter yang dikenal sambil mempertahankan hash katalog', () => {
    expect(isSafeAppLocation('/')).toBe(true)
    expect(isSafeAppLocation('/#kategori')).toBe(true)
    expect(isSafeAppLocation('/cari?q=laptop&min=10000000&max=10499000&brand=acer')).toBe(true)
    expect(isSafeAppLocation('/kategori/laptop/laptop-kerja?min=10000000&brand=acer')).toBe(true)
    expect(isSafeAppLocation('/produk/kg-acer-al14-44p-r1xh')).toBe(true)
    expect(isSafeAppLocation('/cari?q=AL14%2044P-R1XH')).toBe(true)
  })

  it('menolak URL luar, skema alternatif, rute non-A, taxonomy palsu dan filter malformed', () => {
    for (const location of [
      'https://evil.example/', '//evil.example/', '/\\evil.example/', '/search', '/admin',
      '/kategori/not-a-category', '/kategori/laptop/not-a-subcategory', '/#not-kategori',
      '/produk/unknown-id', '/produk/../cari', '/cari?redirect=https://evil.example/',
      '/cari?min=-1', '/cari?min=9&max=1', '/cari?brand=unknown', '/cari?q=a&q=b',
    ]) {
      expect(isSafeAppLocation(location), location).toBe(false)
    }
  })

  it('menerima descriptor produk hanya bila bentuk dan halaman asal valid', () => {
    expect(isSafeProductOrigin(origin)).toBe(true)
    expect(isSafeProductOrigin({ ...origin, productId: 'unknown-id' })).toBe(false)
    expect(isSafeProductOrigin({ ...origin, focusId: 'not-a-product-card' })).toBe(false)
    expect(isSafeProductOrigin({ ...origin, location: '//evil.example/' })).toBe(false)
    expect(isSafeProductOrigin({ ...origin, entryIndex: -1 })).toBe(false)
    expect(isSafeProductOrigin(null)).toBe(false)
  })

  it('mengembalikan hanya entry memori yang sama dengan router key dan URL lengkap', () => {
    expect(canRestoreProductEntry(memory, origin.entryKey, origin.location)).toBe(true)
    expect(canRestoreProductEntry(memory, 'other-router-key', origin.location)).toBe(false)
    expect(canRestoreProductEntry(memory, origin.entryKey, '/cari?q=laptop')).toBe(false)
    expect(canRestoreProductEntry({ ...memory, focusId: '' }, origin.entryKey, origin.location)).toBe(false)
  })

  it('mengenali key default Router hanya pada entry awal index nol', () => {
    expect(historyEntryMatches({ idx: 0 }, 'default', 0)).toBe(true)
    expect(historyEntryMatches({ idx: 0, key: 'other' }, 'default', 0)).toBe(false)
    expect(historyEntryMatches({ idx: 1 }, 'default', 0)).toBe(false)
    expect(historyEntryMatches({ idx: 1, key: 'entry-1' }, 'entry-1', 1)).toBe(true)
  })

  it('mengizinkan return hanya dari entry tepat berikutnya dengan snapshot yang cocok', () => {
    expect(canReturnToProductOrigin(origin, memory, origin.productId, origin.entryIndex + 1)).toBe(true)
    expect(canReturnToProductOrigin(origin, memory, origin.productId, origin.entryIndex + 2)).toBe(false)
    expect(canReturnToProductOrigin(origin, memory, 'kg-adata-legend-710-1tb-m-2-nvme-pcie-gen3x4-ssd', 3)).toBe(false)
    expect(canReturnToProductOrigin(origin, undefined, origin.productId, 3)).toBe(false)
    expect(canReturnToProductOrigin(origin, { ...memory, location: '/produk/kg-acer-al14-44p-r1xh' }, origin.productId, 3)).toBe(false)
  })
})
