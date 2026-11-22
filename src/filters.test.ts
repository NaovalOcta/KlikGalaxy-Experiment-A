import { describe, expect, it } from 'vitest'
import { categories, productsInCategory, searchProducts } from './catalog'
import { filterProducts, formatRupiah, parsePrices } from './filters'

describe('penyaringan hasil', () => {
  const laptop = searchProducts('laptop')
  const accessories = productsInCategory(categories.find(({ id }) => id === 'aksesori')!)

  it('menerapkan harga minimum dan maksimum secara inklusif', () => {
    expect(filterProducts(laptop, { min: 56_999_000 })).toHaveLength(1)
    expect(filterProducts(accessories, { max: 13_000 })).toHaveLength(1)
  })

  it('menggabungkan rentang dan merek dalam konteks pencarian yang sama', () => {
    const matches = filterProducts(laptop, { min: 10_000_000, max: 10_499_000, brand: 'acer' })
    expect(matches.map(({ id }) => id)).toEqual(['kg-acer-al14-44p-r1xh'])
  })

  it('mempertahankan konteks kategori saat hasil kosong, merek diubah, atau filter direset', () => {
    expect(filterProducts(accessories, { max: 100 })).toEqual([])
    expect(filterProducts(accessories, { brand: 'anker' })).toHaveLength(4)
    expect(filterProducts(accessories, {})).toHaveLength(23)
  })
})

describe('harga simulasi', () => {
  it('menerima batas kosong, nol, dan kedua batas yang sama', () => {
    expect(parsePrices('', ' 0 ')).toEqual({ prices: { max: 0 } })
    expect(parsePrices('13000', '13000')).toEqual({ prices: { min: 13000, max: 13000 } })
  })

  it.each(['-1', '5000.5', '1.000', '1e3', 'Rp 5000', '9007199254740992'])(
    'menolak input %s dengan petunjuk koreksi pada kolom yang tepat',
    (invalid) => {
      expect(parsePrices(invalid, '')).toMatchObject({ field: 'min', error: expect.any(String) })
      expect(parsePrices('', invalid)).toMatchObject({ field: 'max', error: expect.any(String) })
    },
  )

  it('menolak maksimum yang lebih rendah daripada minimum', () => {
    expect(parsePrices('300000', '100000')).toMatchObject({ field: 'max', error: expect.any(String) })
  })

  it('menampilkan harga Rupiah tanpa desimal', () => {
    expect(formatRupiah(10_499_000)).toBe('Rp 10.499.000')
  })
})
