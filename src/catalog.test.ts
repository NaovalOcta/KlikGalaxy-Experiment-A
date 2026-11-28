import { describe, expect, it } from 'vitest'
import manifest from '../shared-data/dataset-manifest.json'
import { categories, products, productsInCategory, searchProducts } from './catalog'

describe('penelusuran katalog', () => {
  it('mencakup kedua subkategori pada daftar induk Laptop', () => {
    const laptop = categories.find(({ id }) => id === 'laptop')!
    expect(productsInCategory(laptop)).toHaveLength(51)
    expect(productsInCategory(laptop, laptop.children.find(({ id }) => id === 'laptop-gaming'))).toHaveLength(24)
  })

  it('mengenali jenis dan alias tanpa mencampur dudukan laptop atau laptop berpenyimpanan SSD', () => {
    expect(searchProducts('  NOTEBOOK  ')).toHaveLength(51)
    expect(searchProducts('laptop').every((product) => product.product_type_id === 'laptop')).toBe(true)
    expect(searchProducts('ssd')).toHaveLength(26)
  })

  it('menemukan model dengan tanda baca dan menggabungkan kata dari merek serta jenis', () => {
    expect(searchProducts('AL14 44P-R1XH').map(({ id }) => id)).toEqual(['kg-acer-al14-44p-r1xh'])
    expect(searchProducts('notebook Acer')).toHaveLength(6)
    expect(searchProducts('dudukan laptop')).toHaveLength(3)
  })

  it('mengembalikan daftar kosong untuk kata yang tidak cocok atau kueri kosong', () => {
    expect(searchProducts('produk-tidak-ada-123456')).toEqual([])
    expect(searchProducts('   ')).toEqual([])
  })

  it('memuat snapshot utuh dengan identitas, harga, dan keanggotaan kategori yang valid', () => {
    expect(manifest.dataset_version).toBe('1.0.0')
    expect(products).toHaveLength(manifest.total_products)
    expect(new Set(products.map(({ id }) => id)).size).toBe(products.length)
    for (const product of products) {
      const category = categories.find(({ id }) => id === product.category_id)
      expect(category?.children.some(({ id }) => id === product.subcategory_id), product.id).toBe(true)
      expect(Number.isSafeInteger(product.price_idr) && product.price_idr >= 0, product.id).toBe(true)
    }
  })
})
