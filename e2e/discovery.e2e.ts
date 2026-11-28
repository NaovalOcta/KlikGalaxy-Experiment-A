import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const knownLaptop = 'ACER ASPIRE LITE 14 AL14-44P-R1XH - Ryzen 7 7730U 512GB SSD 8GB RAM - Silver'

function resultCount(page: Page) {
  return page.getByRole('status')
}

async function expectFitsViewport(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
}

test('F-01 memulai pencarian dari beranda lewat Enter dan tombol dengan hasil yang sama', async ({ page, baseURL }, info) => {
  const externalRequests: string[] = []
  const errors: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== new URL(baseURL!).origin) externalRequests.push(request.url())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Jelajahi kategori' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Jelajahi kategori' })).toBeInViewport()
  await expectFitsViewport(page)
  await page.screenshot({ path: info.outputPath('beranda.png'), fullPage: true })

  const search = page.getByRole('searchbox', { name: 'Cari produk' })
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Lewati ke konten utama' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'KlikGalaxy, beranda' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(search).toBeFocused()
  expect(await search.evaluate((input) => getComputedStyle(input).outlineStyle)).toBe('solid')
  await search.fill('laptop')
  await search.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hasil pencarian “laptop”')
  await expect(search).toHaveValue('laptop')
  await expect(page.getByRole('searchbox')).toHaveCount(1)
  await expect(resultCount(page)).toHaveText('51 produk')
  const names = page.getByRole('list', { name: 'Daftar produk' }).getByRole('heading', { level: 3 })
  const fromEnter = await names.allTextContents()
  expect(fromEnter[0]).toBe(knownLaptop)
  expect(fromEnter.every((name) => !/laptop stand/i.test(name))).toBe(true)

  await page.goBack()
  await expect(page).toHaveURL('/')
  await search.fill('laptop')
  await page.getByRole('button', { name: 'Cari produk' }).click()
  await expect(names).toHaveCount(51)
  expect(await names.allTextContents()).toEqual(fromEnter)
  await expectFitsViewport(page)
  expect(externalRequests).toEqual([])
  expect(errors).toEqual([])
})

test('F-01 memberi petunjuk untuk kueri kosong dan memulihkan pencarian tanpa hasil', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Cari produk' }).click()
  await expect(page.getByRole('alert')).toContainText('Masukkan nama')
  const search = page.getByRole('searchbox')
  await expect(search).toBeFocused()
  await search.fill('tidak-ada-190071')
  await search.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('tidak-ada-190071')
  await expect(resultCount(page)).toHaveText('0 produk')
  await expect(page.getByRole('heading', { name: 'Kata kunci tidak menemukan produk' })).toBeVisible()
  await page.getByRole('button', { name: 'Ubah kata kunci' }).click()
  await expect(search).toBeFocused()
  await search.fill('AL14-44P-R1XH')
  await search.press('Enter')
  await expect(resultCount(page)).toHaveText('1 produk')
  await expect(page.getByRole('heading', { name: knownLaptop })).toBeVisible()
  await expect(page.getByText('Harga simulasi')).toBeVisible()
  await expect(page.getByText('Rp 10.499.000')).toBeVisible()
  await page.getByRole('link', { name: 'Kembali ke beranda' }).click()
  await expect(page).toHaveURL('/')
})

test('F-02 membuka subkategori, induk dan konteks sebelumnya', async ({ page }, info) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Kategori', exact: true }).click()
  await expect(page).toHaveURL('/#kategori')
  await expect(page.getByRole('heading', { name: 'Jelajahi kategori' })).toBeInViewport()
  await expect(page.getByRole('region', { name: 'Jelajahi kategori' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Laptop 51 produk' })).toBeFocused()
  const child = page.getByRole('link', { name: 'Laptop Gaming', exact: true })
  await child.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Laptop Gaming')
  await expect(resultCount(page)).toHaveText('24 produk')
  await expectFitsViewport(page)
  await page.screenshot({ path: info.outputPath('kategori.png') })

  await page.getByRole('navigation', { name: 'Lokasi kategori' }).getByRole('link', { name: 'Laptop' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Laptop')
  await expect(resultCount(page)).toHaveText('51 produk')
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Laptop Gaming')
  await expect(resultCount(page)).toHaveText('24 produk')
  await page.getByRole('link', { name: 'Kembali ke kategori beranda' }).click()
  await expect(page).toHaveURL('/#kategori')
  await expect(page.getByRole('heading', { name: 'Jelajahi kategori' })).toBeInViewport()
})

for (const { label, findPath, title } of [
  { label: 'pencarian', findPath: '/cari?q=laptop', title: 'Hasil pencarian “laptop”' },
  { label: 'kategori', findPath: '/kategori/laptop', title: 'Laptop' },
]) {
  test(`F-03 menggabungkan, mengubah, memulihkan, dan mereset filter ${label}`, async ({ page }, info) => {
    await page.goto(findPath)
    const min = page.getByRole('textbox', { name: 'Minimum', exact: true })
    const max = page.getByRole('textbox', { name: 'Maksimum', exact: true })
    const brand = page.getByLabel('Merek', { exact: true })
    const submit = page.getByRole('button', { name: 'Terapkan filter' })
    const active = page.getByRole('group', { name: 'Filter aktif' })
    const toggle = page.getByRole('button', { name: 'Filter produk', exact: true })
    const collapsible = await toggle.isVisible()

    async function openFilters() {
      if (!collapsible) return
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(min).toBeHidden()
      await toggle.tap()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(min).toBeVisible()
    }

    if (collapsible) {
      await expect(page.getByRole('heading', { name: knownLaptop })).toBeInViewport()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(min).toBeHidden()
      await toggle.focus()
      await page.keyboard.press('Enter')
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await page.keyboard.press('Tab')
      await expect(min).toBeFocused()
    }
    await min.focus()
    await page.keyboard.type('10000000')
    await page.keyboard.press('Tab')
    await expect(max).toBeFocused()
    await page.keyboard.type('10499000')
    await page.keyboard.press('Tab')
    await expect(brand).toBeFocused()
    await brand.selectOption({ label: 'Acer' })
    await page.keyboard.press('Tab')
    await expect(submit).toBeFocused()
    await page.keyboard.press('Enter')

    await expect(resultCount(page)).toHaveText('1 produk dari 51')
    await expect(page.getByRole('heading', { name: knownLaptop })).toBeVisible()
    await expect(active.getByRole('button', { name: 'Hapus filter Min. Rp 10.000.000' })).toBeVisible()
    await expect(active.getByRole('button', { name: 'Hapus filter Maks. Rp 10.499.000' })).toBeVisible()
    await expect(active.getByRole('button', { name: 'Hapus filter Merek Acer' })).toBeVisible()
    await expect(page.getByRole('heading', { name: '1 produk dari 51' })).toBeFocused()
    await expectFitsViewport(page)
    if (label === 'pencarian') {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.screenshot({ path: info.outputPath('pencarian-terfilter.png'), fullPage: true })
    }

    await openFilters()
    await max.fill('7000000')
    await submit.click()
    await expect(page.getByRole('alert')).toContainText('Harga maksimum harus sama dengan atau lebih besar')
    await expect(max).toHaveAttribute('aria-invalid', 'true')
    await expect(max).toBeFocused()
    await expect(resultCount(page)).toHaveText('1 produk dari 51')
    await expect(max).toHaveValue('7000000')
    if (collapsible) await expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await min.fill('90000000')
    await max.fill('')
    await submit.click()
    await expect(page.getByRole('heading', { name: 'Tidak ada produk yang cocok dengan filter' })).toBeVisible()
    await expect(resultCount(page)).toHaveText('0 produk dari 51')
    await expect(page.getByRole('alert')).toHaveCount(0)
    await expectFitsViewport(page)
    await page.getByRole('button', { name: 'Hapus filter dan lihat produk' }).click()
    await expect(resultCount(page)).toHaveText('51 produk')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    await expect(active).toHaveCount(0)

    await page.goBack()
    await openFilters()
    await expect(min).toHaveValue('90000000')
    await expect(resultCount(page)).toHaveText('0 produk dari 51')
    await page.goBack()
    await expect(resultCount(page)).toHaveText('1 produk dari 51')
    await page.reload()
    await openFilters()
    await expect(brand).toHaveValue('acer')
    await expect(resultCount(page)).toHaveText('1 produk dari 51')
    await active.getByRole('button', { name: 'Hapus filter Maks. Rp 10.499.000' }).click()
    await expect(active.getByRole('button', { name: 'Hapus filter Maks. Rp 10.499.000' })).toHaveCount(0)
    await expect(active.getByRole('button', { name: 'Hapus filter Merek Acer' })).toBeVisible()
    await expect(resultCount(page)).toHaveText('3 produk dari 51')

    if (label === 'pencarian') {
      await page.getByRole('searchbox').fill('SSD')
      await page.getByRole('button', { name: 'Cari produk' }).click()
      await expect(resultCount(page)).toHaveText('26 produk')
      await expect(active).toHaveCount(0)
    } else {
      await active.getByRole('button', { name: 'Hapus semua filter' }).click()
      await expect(resultCount(page)).toHaveText('51 produk')
      await expect(active).toHaveCount(0)
    }
  })
}
