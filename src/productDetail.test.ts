import { describe, expect, it } from 'vitest'
import parity from '../docs/a3-evidence/PARITY-MATRIX.json'
import type { Product } from './catalog'
import { categories, getProductById, products } from './catalog'
import {
  detailedSpecifications,
  findSimilarTaxonomyConflicts,
  keySpecifications,
  productCategoryPath,
  selectSimilarProducts,
  similarProductsCategoryPath,
} from './productDetail'

function fixtureProduct(overrides: Partial<Product> & Pick<Product, 'id' | 'product_type_id'>): Product {
  return {
    id: overrides.id,
    name: overrides.name ?? overrides.id,
    brand: overrides.brand ?? 'Fixture',
    brand_id: overrides.brand_id ?? 'fixture',
    model: overrides.model ?? null,
    product_type: overrides.product_type ?? overrides.product_type_id,
    product_type_id: overrides.product_type_id,
    category_id: overrides.category_id ?? 'laptop',
    subcategory_id: overrides.subcategory_id ?? null,
    price_idr: overrides.price_idr ?? 1,
    specifications: overrides.specifications ?? {},
  }
}

describe('model halaman detail produk', () => {
  it('mencari hanya ID produk persis dan mempertahankan proyeksi spesifikasi katalog', () => {
    expect(getProductById('kg-acer-al14-44p-r1xh')?.name)
      .toBe('ACER ASPIRE LITE 14 AL14-44P-R1XH - Ryzen 7 7730U 512GB SSD 8GB RAM - Silver')
    expect(getProductById('KG-ACER-AL14-44P-R1XH')).toBeUndefined()
    expect(getProductById('kg-acer-al14-44p')).toBeUndefined()
    expect(getProductById('kg-product-tidak-ada')).toBeUndefined()
    expect(getProductById('kg-acer-al14-44p-r1xh')?.specifications.processor)
      .toBe('AMD Ryzen 7 7730U (8 Core / 16 Thread, hingga 4.5GHz)')
  })

  it('menghasilkan key dan full specifications sesuai fixture independen untuk seluruh 100 produk', () => {
    expect(products).toHaveLength(100)
    expect(new Set(products.map(({ id }) => id)).size).toBe(100)

    for (const expected of parity.products) {
      const product = getProductById(expected.id)
      expect(product, expected.id).toBeDefined()
      expect(product?.name, expected.id).toBe(expected.name)
      expect(product?.brand, expected.id).toBe(expected.brand)
      expect(product?.model, expected.id).toBe(expected.model)
      expect(product?.product_type_id, expected.id).toBe(expected.product_type_id)
      expect(product?.category_id, expected.id).toBe(expected.category_id)
      expect(product?.subcategory_id, expected.id).toBe(expected.subcategory_id)
      expect(product?.price_idr, expected.id).toBe(expected.price_idr)
      expect(keySpecifications(product!.product_type_id, product!.specifications), expected.id)
        .toEqual(expected.key_specifications)
      expect(detailedSpecifications(product!.product_type_id, product!.specifications), expected.id)
        .toEqual(expected.detailed_specifications)
      expect(selectSimilarProducts(product!, products).map(({ id }) => id), expected.id)
        .toEqual(expected.a3_contract_similar_ids)
    }
  })

  it('menampilkan key fields yang tersedia tanpa mengisi slot kosong', () => {
    const cable = getProductById('kg-anker-322-usb-type-c-to-type-c-pd-60w-mfi-cable-0-9m')!
    const stand = getProductById('kg-rexus-dbm-03-17-32-inch-single-arm-monitor-bracket-with-laptop-stand')!

    expect(keySpecifications(cable.product_type_id, cable.specifications).map(({ key }) => key))
      .toEqual(['connector', 'length', 'power'])
    expect(keySpecifications(stand.product_type_id, stand.specifications).map(({ key }) => key))
      .toEqual(['compatibility', 'feature'])
  })

  it('merapikan nilai array dan primitive serta mengabaikan nilai kosong dan metadata', () => {
    expect(detailedSpecifications('laptop', {
      processor: '  ',
      ports: [' USB-C ', null, [' HDMI ', '']],
      numeric_value: 0,
      boolean_value: false,
      object_value: { model: 'x', unit: 'Ω' },
      empty_array: [],
      source_product_url: 'https://example.invalid/product',
      primary_image: { source_url: 'https://example.invalid/image.jpg' },
      captured_at: '2026-12-11T00:00:00Z',
    })).toEqual([
      { key: 'ports', label: 'Port', values: ['USB-C', 'HDMI'] },
      { key: 'boolean_value', label: 'Boolean Value', values: ['false'] },
      { key: 'numeric_value', label: 'Numeric Value', values: ['0'] },
      { key: 'object_value', label: 'Object Value', values: ['{"model":"x","unit":"Ω"}'] },
    ])
  })

  it('mempertahankan nilai panjang, Unicode, garansi dan caveat berat tanpa pemotongan', () => {
    const longValue = `Rincian kompatibilitas — ${'ukuran yang didukung '.repeat(12)}14–32 inci`
    const result = detailedSpecifications('dudukan-laptop', {
      compatibility: longValue,
      feature: '折りたたみ式 dan adjustable',
      material: '\t ',
    })
    expect(result.map(({ values }) => values[0])).toEqual(['折りたたみ式 dan adjustable', longValue])

    const acer = getProductById('kg-acer-al14-44p-r1xh')!
    expect(detailedSpecifications(acer.product_type_id, acer.specifications).find(({ key }) => key === 'warranty')?.values)
      .toEqual(['3 tahun service dan 1 tahun ADP, Acer Indonesia'])
    expect(detailedSpecifications(acer.product_type_id, acer.specifications).find(({ key }) => key === 'weight_listing'))
      .toEqual({
        key: 'weight_listing', label: 'Berat pada listing',
        values: ['4,00 kg (nilai Berat pada listing, konteks berat tidak dijelaskan sumber)'],
      })
  })
})

describe('pemilihan produk sejenis dan tujuan katalog', () => {
  it('mengurutkan subkategori lalu tipe, membatasi empat, menghapus duplikat dan mengecualikan konflik tipe', () => {
    const current = fixtureProduct({ id: 'current', product_type_id: 'laptop', subcategory_id: 'laptop-kerja' })
    const productsForSelection = [
      fixtureProduct({ id: 'z-same', product_type_id: 'laptop', subcategory_id: 'laptop-kerja' }),
      fixtureProduct({ id: 'a-same', product_type_id: 'laptop', subcategory_id: 'laptop-kerja' }),
      fixtureProduct({ id: 'cross-type-conflict', product_type_id: 'ssd', subcategory_id: 'laptop-kerja' }),
      fixtureProduct({ id: 'b-other', product_type_id: 'laptop', subcategory_id: 'laptop-gaming' }),
      fixtureProduct({ id: 'c-other', product_type_id: 'laptop', subcategory_id: null }),
      fixtureProduct({ id: 'current', product_type_id: 'laptop', subcategory_id: 'laptop-kerja' }),
      fixtureProduct({ id: 'a-same', product_type_id: 'laptop', subcategory_id: 'laptop-kerja' }),
    ]

    expect(selectSimilarProducts(current, productsForSelection).map(({ id }) => id))
      .toEqual(['a-same', 'z-same', 'b-other', 'c-other'])
    expect(findSimilarTaxonomyConflicts(current, productsForSelection).map(({ id }) => id))
      .toEqual(['cross-type-conflict'])
  })

  it('tidak menganggap dua subkategori kosong sebagai kecocokan', () => {
    const current = fixtureProduct({ id: 'current', product_type_id: 'laptop', subcategory_id: null })
    const otherType = fixtureProduct({ id: 'other-type', product_type_id: 'ssd', subcategory_id: null })
    expect(selectSimilarProducts(current, [otherType])).toEqual([])
    expect(findSimilarTaxonomyConflicts(current, [otherType])).toEqual([])
  })

  it('mengembalikan hasil tersedia ketika kandidat sejenis kurang dari empat atau tidak ada', () => {
    const current = fixtureProduct({ id: 'current', product_type_id: 'ssd', subcategory_id: 'ssd' })
    const one = fixtureProduct({ id: 'one', product_type_id: 'ssd', subcategory_id: 'ssd' })
    const irrelevant = fixtureProduct({ id: 'irrelevant', product_type_id: 'laptop', subcategory_id: null })
    expect(selectSimilarProducts(current, [one])).toEqual([one])
    expect(selectSimilarProducts(current, [irrelevant])).toEqual([])
  })

  it('memberi tujuan see-all hanya ketika taxonomy mencakup setiap kandidat', () => {
    const laptop = categories.find(({ id }) => id === 'laptop')!
    const work = laptop.children.find(({ id }) => id === 'laptop-kerja')!
    const current = fixtureProduct({ id: 'current', product_type_id: 'laptop', category_id: laptop.id, subcategory_id: work.id })
    const workItems = [
      fixtureProduct({ id: 'work-a', product_type_id: 'laptop', category_id: laptop.id, subcategory_id: work.id }),
      fixtureProduct({ id: 'work-b', product_type_id: 'laptop', category_id: laptop.id, subcategory_id: work.id }),
    ]
    const mixedLaptopItems = [
      ...workItems,
      fixtureProduct({ id: 'gaming', product_type_id: 'laptop', category_id: laptop.id, subcategory_id: 'laptop-gaming' }),
    ]
    const unrelated = [fixtureProduct({ id: 'ssd', product_type_id: 'ssd', category_id: 'komponen-pc', subcategory_id: 'ssd' })]

    expect(productCategoryPath(current, categories)).toBe('/kategori/laptop/laptop-kerja')
    expect(similarProductsCategoryPath(current, workItems)).toBe('/kategori/laptop/laptop-kerja')
    expect(similarProductsCategoryPath(current, mixedLaptopItems)).toBe('/kategori/laptop')
    expect(similarProductsCategoryPath(current, unrelated)).toBeUndefined()
  })
})
