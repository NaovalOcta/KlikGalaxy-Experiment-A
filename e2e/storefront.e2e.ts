import { expect, test } from '@playwright/test'
import productData from '../shared-data/products.json' with { type: 'json' }
import collections from '../supplemental-data/homepage-collections.json' with { type: 'json' }

test('kategori mendahului kampanye simulasi dan rak memakai produk katalog', async ({ page }) => {
  await page.goto('/')
  const categories = page.getByRole('region', { name: 'Jelajahi kategori' })
  const campaigns = page.getByRole('region', { name: 'Inspirasi belanja' })
  const categoryBox = await categories.boundingBox()
  const campaignBox = await campaigns.boundingBox()
  expect(categoryBox!.y + categoryBox!.height).toBeLessThan(campaignBox!.y)
  await expect(campaigns.getByText('Materi promosi simulasi untuk prototipe akademik.')).toBeVisible()
  await expect(categories.getByRole('link', { name: 'Komponen PC 26 produk' })).toBeVisible()
  await expect(categories.getByRole('link', { name: 'Aksesori 23 produk' })).toBeVisible()
  await expect(page.getByRole('searchbox')).toBeInViewport()
  for (const shelf of collections) {
    const products = page.getByRole('list', { name: `Pilihan ${shelf.title}` })
    const expected = shelf.product_ids.map((id) => productData.find((product) => product.id === id)!.name)
    await expect(products.getByRole('heading')).toHaveText(expected)
    await expect(products.getByText('Harga simulasi', { exact: true })).toHaveCount(4)
  }
  const more = campaigns.getByText('Inspirasi lainnya', { exact: true })
  await more.focus()
  await more.press('Enter')
  await expect(campaigns.getByRole('link', { name: 'Jelajahi aksesori' })).toBeVisible()
  await campaigns.getByRole('link', { name: 'Jelajahi SSD' }).click()
  await expect(page).toHaveURL('/kategori/komponen-pc/ssd')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SSD')
  await page.goBack()
  await page.getByRole('link', { name: 'Lihat semua Laptop Kerja' }).click()
  await expect(page).toHaveURL('/kategori/laptop/laptop-kerja')
})

test('gambar utama gagal, beralih ke fallback lokal lalu berhenti saat fallback gagal', async ({ page }) => {
  const image = page.getByRole('list', { name: 'Daftar produk' }).getByRole('img')
  await page.route('**/assets/products/work-compact.webp', (route) => route.abort())
  await page.goto('/cari?q=AL14-44P-R1XH')
  await expect(image).toHaveAttribute('src', '/assets/fallback/laptop-kerja.svg')
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0)
  await expect(page.getByText('Ilustrasi produk', { exact: true })).toBeVisible()

  let fallbackFailures = 0
  await page.route('**/assets/fallback/laptop-kerja.svg', (route) => {
    fallbackFailures++
    return route.abort()
  })
  await page.reload()
  await expect(page.getByText('Ilustrasi tidak tersedia')).toBeVisible()
  await expect(image).toHaveCount(0)
  expect(fallbackFailures).toBe(1)
})
