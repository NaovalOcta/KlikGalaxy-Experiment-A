/// <reference types="node" />

import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import frozenManifest from '../shared-data/dataset-manifest.json'
import assetManifest from '../supplemental-data/asset-manifest.json'
import categoryVisuals from '../supplemental-data/category-visuals.json'
import productVisuals from '../supplemental-data/product-visuals.json'
import collections from '../supplemental-data/homepage-collections.json'
import promotions from '../supplemental-data/simulated-promotions.json'
import { categories, products } from './catalog'

const assets = new Map(assetManifest.assets.map((asset) => [asset.asset_id, asset]))
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex')

describe('integritas aset A2', () => {
  it('memverifikasi berkas lokal, ukuran, tipe, checksum, serta aset duplikat', () => {
    expect(assets.size).toBe(assetManifest.assets.length)
    const hashes = new Set<string>()
    for (const asset of assets.values()) {
      expect(asset.relative_file_path).toMatch(/^assets\/(?:products|categories|promotions|fallback)\/[a-z0-9-]+\.(?:svg|webp)$/)
      const bytes = readFileSync(`public/${asset.relative_file_path}`)
      expect(bytes.length).toBe(asset.file_size_bytes)
      expect(sha256(bytes)).toBe(asset.sha256)
      expect(hashes.has(asset.sha256)).toBe(false)
      hashes.add(asset.sha256)
      if (asset.format === 'webp') {
        expect(bytes.toString('ascii', 0, 4)).toBe('RIFF')
        expect(bytes.toString('ascii', 8, 12)).toBe('WEBP')
      } else {
        expect(bytes.toString()).toContain(`viewBox="0 0 ${asset.width} ${asset.height}"`)
      }
    }
  })

  it('memberi setiap produk gambar utama dan fallback dari konteks subkategori yang sama', () => {
    const visualById = new Map(productVisuals.map((visual) => [visual.product_id, visual]))
    expect(visualById.size).toBe(products.length)
    expect(visualById.size).toBe(productVisuals.length)
    const fallbackBySubcategory = new Map(categoryVisuals.flatMap((category) =>
      category.subcategories.map((subcategory) => [subcategory.subcategory_id, subcategory.fallback_asset_id] as const),
    ))
    for (const product of products) {
      const visual = visualById.get(product.id)!
      const main = assets.get(visual.primary_asset_id)
      const fallback = assets.get(visual.fallback_asset_id)
      expect(visual.frozen_name).toBe(product.name)
      expect(visual.brand).toBe(product.brand)
      expect(visual.category_id).toBe(product.category_id)
      expect(visual.subcategory_id).toBe(product.subcategory_id)
      expect(visual.fallback_asset_id).toBe(fallbackBySubcategory.get(visual.subcategory_id))
      expect(main?.represented_product_type).toBe(visual.subcategory_label)
      expect(main?.representation_type).toBe(visual.representation_type)
      expect(fallback?.asset_type).toBe('fallback')
      expect(fallback?.represented_product_type).toBe(visual.subcategory_label)
      expect(visual.alt_text).toMatch(/^Ilustrasi representatif/)
    }
  })

  it('menghubungkan ilustrasi, promosi, dan rak dengan taksonomi dan produk nyata', () => {
    for (const category of categories) {
      const visual = categoryVisuals.find((item) => item.category_id === category.id)!
      expect(assets.get(visual.asset_id)?.asset_type).toBe('category')
      expect(visual.subcategories.map((child) => child.subcategory_id)).toEqual(category.children.map((child) => child.id))
    }
    for (const promo of promotions) {
      expect(assets.get(promo.asset_id)?.asset_type).toBe('promotion')
      expect(promo.simulation_status).toBe('SIMULASI_AKADEMIK')
      const category = categories.find((item) => item.id === promo.associated_category_id)!
      const child = category.children.find((item) => item.id === promo.associated_subcategory_id)
      if (promo.associated_subcategory_id) expect(child).toBeDefined()
      expect(promo.supported_destination).toBe(`/kategori/${category.id}${child ? `/${child.id}` : ''}`)
    }
    for (const shelf of collections) {
      expect(new Set(shelf.product_ids).size).toBe(4)
      const entries = shelf.product_ids.map((id) => products.find((product) => product.id === id)!)
      expect(new Set(entries.map((product) => product.brand_id)).size).toBe(4)
      expect(entries.every((product) => product.category_id === shelf.category_id && product.subcategory_id === shelf.subcategory_id)).toBe(true)
    }
  })

  it('mempertahankan checksum awal PRD dan paket katalog beku', () => {
    expect(sha256(readFileSync('docs/PRD.md'))).toBe('8567f2139fb050d5b5e1787e1e95b73c6261eb25a2661f5e0c0e2600065d0762')
    expect(sha256(readFileSync('shared-data/dataset-manifest.json'))).toBe('544e1e9f51ab161221b3f5c8a981958a78fd6af4663e5204795537a7f94b6b47')
    for (const [file, hash] of Object.entries(frozenManifest.sha256)) {
      expect(sha256(readFileSync(`shared-data/${file}`))).toBe(hash)
    }
  })
})
