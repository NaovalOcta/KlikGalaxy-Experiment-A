import { expect, test } from '@playwright/test'
import parity from '../docs/a3-evidence/PARITY-MATRIX.json' with { type: 'json' }
import assetManifest from '../supplemental-data/asset-manifest.json' with { type: 'json' }
import categoryData from '../shared-data/categories.json' with { type: 'json' }
import homepageCollections from '../supplemental-data/homepage-collections.json' with { type: 'json' }

const acerId = 'kg-acer-al14-44p-r1xh'
const acerName = 'ACER ASPIRE LITE 14 AL14-44P-R1XH - Ryzen 7 7730U 512GB SSD 8GB RAM - Silver'

test('A3 route membuka ID tepat dari URL langsung dan setelah refresh', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)

  await expect(page).toHaveURL(`/produk/${acerId}`)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1, name: acerName })).toBeVisible()
  await expect(page).toHaveTitle(`${acerName} · KlikGalaxy`)
  await expect(page.getByRole('link', { name: 'Kategori', exact: true })).toBeVisible()

  await page.reload()
  await expect(page).toHaveURL(`/produk/${acerId}`)
  await expect(page.getByRole('heading', { level: 1, name: acerName })).toBeVisible()
})

test('A3 unknown product ID shows local recovery and no stale product details', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)
  await page.goto('/produk/kg-produk-tidak-ada')

  await expect(page).toHaveURL('/produk/kg-produk-tidak-ada')
  await expect(page.getByRole('heading', { level: 1, name: 'Produk tidak ditemukan' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: acerName })).toHaveCount(0)
  await expect(page).toHaveTitle('Produk tidak ditemukan · KlikGalaxy')
  await page.getByRole('link', { name: 'Cari produk' }).click()
  await expect(page).toHaveURL('/cari')
  await expect(page.getByRole('searchbox', { name: 'Cari produk' })).toBeVisible()
  await page.goto('/rute-lama-tidak-terkait')
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Jelajahi kategori' })).toBeVisible()
})

test('A3 PDP retains shared category navigation and A search route', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)
  await page.getByRole('link', { name: 'Kategori', exact: true }).click()
  await expect(page).toHaveURL('/#kategori')
  await expect(page.getByRole('heading', { level: 1, name: 'Jelajahi kategori' })).toBeVisible()

  await page.getByRole('searchbox', { name: 'Cari produk' }).fill('AL14-44P-R1XH')
  await page.getByRole('button', { name: 'Cari produk' }).click()
  await expect(page).toHaveURL('/cari?q=AL14-44P-R1XH')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AL14-44P-R1XH')
})

test('A3 overview, specs, media and similar products preserve the four Frozen product types', async ({ page, baseURL }) => {
  const sampleIds = [
    'kg-acer-al14-44p-r1xh',
    'kg-adata-legend-710-1tb-m-2-nvme-pcie-gen3x4-ssd',
    'kg-anker-322-usb-type-c-to-type-c-pd-60w-mfi-cable-0-9m',
    'kg-rexus-dbm-03-17-32-inch-single-arm-monitor-bracket-with-laptop-stand',
  ]
  const origin = new URL(baseURL!).origin
  const externalRequests: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) externalRequests.push(request.url())
  })

  for (const id of sampleIds) {
    const expected = parity.products.find((product) => product.id === id)!
    await page.goto(`/produk/${id}`)
    await expect(page.locator('main[data-product-id]')).toHaveAttribute('data-product-id', id)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(expected.name)
    await expect(page.getByText(expected.price_source_text, { exact: true }).first()).toBeVisible()
    await expect(page.locator('.product-detail-price p')).toHaveText('Harga simulasi')
    await expect(page.locator('.product-overview-copy > .product-identity'))
      .toContainText(expected.brand ?? 'Merek tidak tersedia')
    if (expected.model) {
      await expect(page.locator('.product-overview-copy > .product-identity')).toContainText(expected.model)
    } else {
      await expect(page.locator('.product-overview-copy > .product-identity')).not.toContainText('Model')
    }
    await expect(page.locator('.product-category-line'))
      .toHaveText([expected.category_label, expected.subcategory_label].filter(Boolean).join(' · '))

    const keyRows = page.locator('.key-specification')
    await expect(keyRows).toHaveCount(expected.key_specifications.length)
    expect(await keyRows.evaluateAll((rows) => rows.map((row) => ({
      key: row.getAttribute('data-spec-key'),
      label: row.querySelector('dt')?.textContent?.trim(),
      value: row.querySelector('dd')?.textContent?.trim(),
    })))).toEqual(expected.key_specifications.map(({ key, label, value }) => ({ key, label, value })))

    const detailRows = page.locator('.detailed-specification-row')
    await expect(detailRows).toHaveCount(expected.detailed_specifications.length)
    expect(await detailRows.evaluateAll((rows) => rows.map((row) => ({
      key: row.getAttribute('data-spec-key'),
      label: row.querySelector('dt')?.textContent?.trim(),
      values: row.querySelector('dd ul')
        ? [...row.querySelectorAll('dd li')].map((item) => item.textContent?.trim())
        : [row.querySelector('dd')?.textContent?.trim()],
    })))).toEqual(expected.detailed_specifications.map(({ key, label, values }) => ({ key, label, values })))

    const image = page.locator('.product-detail-media img')
    await expect(image).toBeVisible()
    await expect(image).toHaveAttribute('data-asset-id', expected.media.primary_asset_id)
    await expect(page.locator('.product-detail-media .visual-disclosure')).toHaveText('Ilustrasi produk')
    expect(await image.evaluate((element) => {
      const img = element as HTMLImageElement
      return { decoded: img.complete && img.naturalWidth > 0, origin: new URL(img.src).origin }
    })).toEqual({ decoded: true, origin })

    await expect(page.getByRole('heading', { name: 'Spesifikasi lengkap' })).toBeVisible()
    await expect(page.getByText('Kelengkapan spesifikasi mengikuti data katalog yang tersedia.')).toBeVisible()
    expect(await page.locator('.similar-products article[data-product-id]').evaluateAll((cards) =>
      cards.map((card) => card.getAttribute('data-product-id')),
    )).toEqual(expected.a3_contract_similar_ids)
    await expect(page.getByRole('button', { name: /beli|keranjang|checkout/i })).toHaveCount(0)
  }
  expect(externalRequests).toEqual([])
})

test('A3 media falls back locally, terminates after the final failure and resets for a new product', async ({ page }) => {
  await page.route('**/assets/products/work-compact.webp', (route) => route.abort())
  await page.goto(`/produk/${acerId}`)

  const image = page.locator('.product-detail-media img')
  await expect(image).toHaveAttribute('data-asset-id', 'fallback-laptop-kerja')
  await image.evaluate((element) => (element as HTMLImageElement).decode())
  expect(await image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)

  await page.goto('/produk/kg-rexus-dbm-03-17-32-inch-single-arm-monitor-bracket-with-laptop-stand')
  await expect(page.locator('.product-detail-media img')).toHaveAttribute('data-asset-id', 'stand-arm')
  await expect(page.locator('.product-detail-media .product-image-unavailable')).toHaveCount(0)
})

test('A3 media ends at a local unavailable state when every eligible image fails', async ({ page }) => {
  await page.route(/\/assets\/(products|fallback)\//, (route) => route.abort())
  await page.goto(`/produk/${acerId}`)
  await expect(page.locator('.product-detail-media .product-image-unavailable'))
    .toHaveText('Ilustrasi tidak tersedia')
  await expect(page.locator('.product-detail-media img')).toHaveCount(0)
})

test('A3 browser can decode every asset in the protected 26-file manifest', async ({ page, baseURL }) => {
  await page.goto('/')
  const results = await page.evaluate(async (paths) => Promise.all(paths.map(async (path) => {
    const image = new Image()
    image.src = path
    try {
      await image.decode()
      return { path, decoded: image.naturalWidth > 0 && image.naturalHeight > 0, width: image.naturalWidth, height: image.naturalHeight }
    } catch {
      return { path, decoded: false, width: image.naturalWidth, height: image.naturalHeight }
    }
  })), assetManifest.assets.map((asset) => `/${asset.relative_file_path}`))

  expect(assetManifest.assets).toHaveLength(26)
  expect(results.every((result) => result.decoded)).toBe(true)
  for (const asset of assetManifest.assets) {
    const result = results.find((entry) => entry.path === `/${asset.relative_file_path}`)
    expect(result, asset.asset_id).toMatchObject({ width: asset.width, height: asset.height })
    expect(new URL(result!.path, baseURL).origin).toBe(new URL(baseURL!).origin)
  }
})

test('A3 exhaustively renders the pinned contract for all 100 direct product routes', async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Exhaustive route parity is run once; responsive samples run in both projects.')
  const origin = new URL(baseURL!).origin
  const externalRequests: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) externalRequests.push(request.url())
  })

  expect(parity.products).toHaveLength(100)
  for (const expected of parity.products) {
    const response = await page.goto(`/produk/${expected.id}`)
    expect(response?.status(), expected.id).toBe(200)
    const main = page.locator('main.product-detail-page')
    await expect(main, expected.id).toHaveAttribute('data-product-id', expected.id)
    await expect(page.getByRole('heading', { level: 1 }), expected.id).toHaveText(expected.name)
    await expect(page.locator('.product-detail-price > span'), expected.id).toHaveText(expected.price_source_text)
    await expect(page.locator('.product-overview-copy > .product-identity'), expected.id)
      .toContainText(expected.brand ?? 'Merek tidak tersedia')
    if (expected.model) {
      await expect(page.locator('.product-overview-copy > .product-identity'), expected.id).toContainText(expected.model)
    } else {
      await expect(page.locator('.product-overview-copy > .product-identity'), expected.id).not.toContainText('Model')
    }
    await expect(page.locator('.product-category-line'), expected.id)
      .toHaveText([expected.category_label, expected.subcategory_label].filter(Boolean).join(' · '))

    const keyRows = page.locator('.key-specification')
    await expect(keyRows, expected.id).toHaveCount(expected.key_specifications.length)
    expect(await keyRows.evaluateAll((rows) => rows.map((row) => ({
      key: row.getAttribute('data-spec-key'),
      label: row.querySelector('dt')?.textContent?.trim(),
      value: row.querySelector('dd')?.textContent?.trim(),
    })), expected.id)).toEqual(expected.key_specifications.map(({ key, label, value }) => ({ key, label, value })))

    const detailRows = page.locator('.detailed-specification-row')
    await expect(detailRows, expected.id).toHaveCount(expected.detailed_specifications.length)
    expect(await detailRows.evaluateAll((rows) => rows.map((row) => ({
      key: row.getAttribute('data-spec-key'),
      label: row.querySelector('dt')?.textContent?.trim(),
      values: row.querySelector('dd ul')
        ? [...row.querySelectorAll('dd li')].map((item) => item.textContent?.trim())
        : [row.querySelector('dd')?.textContent?.trim()],
    })), expected.id)).toEqual(expected.detailed_specifications.map(({ key, label, values }) => ({ key, label, values })))

    const image = page.locator('.product-detail-media img')
    await expect(image, expected.id).toBeVisible()
    await expect(image, expected.id).toHaveAttribute('data-asset-id', expected.media.primary_asset_id)
    expect(await image.evaluate((element) => {
      const img = element as HTMLImageElement
      return img.complete && img.naturalWidth > 0 && new URL(img.src).origin === location.origin
    }), expected.id).toBe(true)
    await expect(page.locator('.product-detail-media .visual-disclosure'), expected.id).toHaveText('Ilustrasi produk')
    expect(await page.locator('.similar-products article[data-product-id]').evaluateAll((cards) =>
      cards.map((card) => card.getAttribute('data-product-id')),
    ), expected.id).toEqual(expected.a3_contract_similar_ids)
    await expect(page.getByRole('button', { name: /beli|keranjang|checkout/i }), expected.id).toHaveCount(0)
  }
  expect(externalRequests).toEqual([])
})

test('A3 preserves exact filtered-search URL, result set, scroll and card focus on return', async ({ page }) => {
  const sourceURL = '/cari?q=laptop&min=10000000&max=10499000&brand=acer'
  await page.goto(sourceURL)
  await expect(page.getByRole('group', { name: 'Filter aktif' })).toContainText('Merek Acer')
  await expect(page.locator('.product-card[data-product-id]')).toHaveCount(1)
  const sourceCard = page.locator('#product-card-search-kg-acer-al14-44p-r1xh')
  await sourceCard.scrollIntoViewIfNeeded()
  await sourceCard.focus()
  const before = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
  await sourceCard.click()

  await expect(page).toHaveURL(`/produk/${acerId}`)
  const returnButton = page.getByRole('button', { name: 'Kembali ke hasil pencarian' })
  await expect(returnButton).toBeVisible()
  await returnButton.click()

  await expect(page).toHaveURL(sourceURL)
  await expect(page.locator('.product-card[data-product-id]')).toHaveCount(1)
  await expect(page.locator('#product-card-search-kg-acer-al14-44p-r1xh')).toBeFocused()
  const after = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
  expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(8)
  expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(8)
})

test('A3 restores deep listing scroll and the last activated card within eight CSS pixels', async ({ page }) => {
  await page.goto('/cari?q=laptop')
  await expect(page.getByRole('heading', { name: '51 produk' })).toBeVisible()
  const target = page.locator('.product-card-link').last()
  const productId = await target.getAttribute('data-product-id')
  const focusId = await target.getAttribute('id')
  await target.scrollIntoViewIfNeeded()
  await target.focus()
  const before = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
  expect(before.y).toBeGreaterThan(100)
  await target.click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', productId!)
  await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click()
  await expect(page).toHaveURL('/cari?q=laptop')
  await expect(page.locator(`#${focusId}`)).toBeFocused()
  const after = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
  expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(8)
  expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(8)
})

test('A3 keeps the 51-result laptop search and exact-model card identity and return', async ({ page }) => {
  await page.goto('/cari?q=laptop')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('laptop')
  await expect(page.getByRole('heading', { name: '51 produk' })).toBeVisible()
  await expect(page.locator('.product-card[data-product-id]')).toHaveCount(51)

  await page.goto('/cari?q=AL14-44P-R1XH')
  await expect(page.locator('.product-card[data-product-id]')).toHaveCount(1)
  const card = page.locator('#product-card-search-kg-acer-al14-44p-r1xh')
  await card.click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', acerId)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(acerName)
  await page.getByRole('button', { name: 'Kembali ke hasil pencarian' }).click()
  await expect(page).toHaveURL('/cari?q=AL14-44P-R1XH')
  await expect(page.locator('#product-card-search-kg-acer-al14-44p-r1xh')).toBeFocused()
})

test('A3 filtered Category return retains its exact route, filters and independent chip removal', async ({ page }) => {
  const sourceURL = '/kategori/laptop/laptop-gaming?min=10000000&brand=msi'
  await page.goto(sourceURL)
  const filteredCount = parity.products.filter((product) =>
    product.subcategory_id === 'laptop-gaming' && product.price_idr >= 10000000 && product.brand === 'MSI',
  ).length
  await expect(page.getByRole('heading', { name: `${filteredCount} produk dari 24` })).toBeVisible()
  await expect(page.getByRole('group', { name: 'Filter aktif' })).toContainText('Min. Rp 10.000.000')
  await expect(page.getByRole('group', { name: 'Filter aktif' })).toContainText('Merek MSI')
  const card = page.locator('.product-card-link').first()
  const focusId = await card.getAttribute('id')
  await card.click()
  await expect(page.getByRole('button', { name: 'Kembali ke daftar kategori' })).toBeVisible()
  await page.getByRole('button', { name: 'Kembali ke daftar kategori' }).click()
  await expect(page).toHaveURL(sourceURL)
  await expect(page.locator(`#${focusId}`)).toBeFocused()
  await page.getByRole('group', { name: 'Filter aktif' })
    .getByRole('button', { name: 'Hapus filter Merek MSI' }).click()
  const minOnlyCount = parity.products.filter((product) =>
    product.subcategory_id === 'laptop-gaming' && product.price_idr >= 10000000,
  ).length
  await expect(page).toHaveURL('/kategori/laptop/laptop-gaming?min=10000000')
  await expect(page.getByRole('heading', { name: `${minOnlyCount} produk dari 24` })).toBeVisible()
  await expect(page.getByRole('group', { name: 'Filter aktif' })).toContainText('Min. Rp 10.000.000')
  await expect(page.getByRole('group', { name: 'Filter aktif' })).not.toContainText('Merek MSI')
  await page.getByRole('group', { name: 'Filter aktif' }).getByRole('button', { name: 'Hapus semua filter' }).click()
  await expect(page).toHaveURL('/kategori/laptop/laptop-gaming')
  await expect(page.getByRole('heading', { name: '24 produk' })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL('/kategori/laptop/laptop-gaming?min=10000000')
  await expect(page.getByRole('heading', { name: `${minOnlyCount} produk dari 24` })).toBeVisible()
})

test('A3 returns from a child-category card to the same taxonomy URL and focused product', async ({ page }) => {
  const sourceURL = '/kategori/laptop/laptop-gaming'
  await page.goto(sourceURL)
  const sourceCard = page.locator('.product-card-link').first()
  const productId = await sourceCard.getAttribute('data-product-id')
  const focusId = await sourceCard.getAttribute('id')
  await sourceCard.scrollIntoViewIfNeeded()
  const beforeY = await page.evaluate(() => window.scrollY)
  await sourceCard.click()

  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', productId!)
  await expect(page.getByRole('button', { name: 'Kembali ke daftar kategori' })).toBeVisible()
  await page.getByRole('button', { name: 'Kembali ke daftar kategori' }).click()
  await expect(page).toHaveURL(sourceURL)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Laptop Gaming')
  await expect(page.locator(`#${focusId}`)).toBeFocused()
  const afterY = await page.evaluate(() => window.scrollY)
  expect(Math.abs(afterY - beforeY)).toBeLessThanOrEqual(8)
})

test('A3 restores a home-shelf origin and keeps all cards as one native link', async ({ page }) => {
  await page.goto('/')
  let homeAcerFocusId = ''
  for (const shelf of homepageCollections) {
    const section = page.locator('.storefront-section').filter({
      has: page.getByRole('heading', { name: shelf.title, exact: true }),
    })
    const cards = section.locator('.product-card')
    await expect(cards).toHaveCount(shelf.product_ids.length)
    expect(await cards.evaluateAll((items) => items.map((card) => card.querySelectorAll('a').length)))
      .toEqual(shelf.product_ids.map(() => 1))
    const link = section.locator('.product-card-link').first()
    await expect(link).toHaveAttribute('data-product-id', shelf.product_ids[0])
    const focusId = await link.getAttribute('id')
    if (shelf.product_ids[0] === acerId) homeAcerFocusId = focusId!
    await link.scrollIntoViewIfNeeded()
    const before = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
    expect(before.y).toBeGreaterThan(100)
    await link.focus()
    await link.click()
    await expect(page.getByRole('button', { name: 'Kembali ke Beranda' })).toBeVisible()
    await page.getByRole('button', { name: 'Kembali ke Beranda' }).click()
    await expect(page).toHaveURL('/')
    await expect(page.locator(`#${focusId}`)).toBeFocused()
    const after = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))
    expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(8)
    expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(8)
  }

  await page.goto('/cari?q=AL14-44P-R1XH')
  const searchOccurrence = page.locator('#product-card-search-kg-acer-al14-44p-r1xh')
  await expect(searchOccurrence).toHaveAttribute('data-product-id', acerId)
  expect(await searchOccurrence.getAttribute('id')).not.toBe(homeAcerFocusId)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AL14-44P-R1XH')
})

test('A3 parent and all five child taxonomy routes show their exact catalog result counts', async ({ page }) => {
  async function openFirstCardAndVerify() {
    const card = page.locator('.product-card-link').first()
    const id = await card.getAttribute('data-product-id')
    expect(id).toBeTruthy()
    await card.click()
    await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', id!)
  }

  for (const category of categoryData.categories) {
    const parentExpected = parity.products.filter((product) => product.category_id === category.id).length
    await page.goto(`/kategori/${category.id}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(category.label)
    await expect(page.locator('.product-card[data-product-id]')).toHaveCount(parentExpected)
    expect(await page.locator('.product-card').evaluateAll((cards) => cards.map((card) => card.querySelectorAll('a').length)))
      .toEqual(Array.from({ length: parentExpected }, () => 1))
    await openFirstCardAndVerify()

    for (const child of category.children) {
      const childExpected = parity.products.filter((product) => product.subcategory_id === child.id).length
      await page.goto(`/kategori/${category.id}/${child.id}`)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(child.label)
      await expect(page.locator('.product-card[data-product-id]')).toHaveCount(childExpected)
      expect(await page.locator('.product-card').evaluateAll((cards) => cards.map((card) => card.querySelectorAll('a').length)))
        .toEqual(Array.from({ length: childExpected }, () => 1))
      await openFirstCardAndVerify()
    }
  }
})

test('A3 similar-product chain A to B to C returns by focus and supports native Back and Forward', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)
  const linkB = page.locator('.similar-products .product-card-link').first()
  const idB = await linkB.getAttribute('data-product-id')
  const focusB = await linkB.getAttribute('id')
  await linkB.click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', idB!)

  const similarIdsB = await page.locator('.similar-products .product-card-link').evaluateAll((links) =>
    links.map((link) => link.getAttribute('data-product-id')),
  )
  const idC = similarIdsB.find((id) => id && id !== acerId)
  expect(idC).toBeTruthy()
  const linkC = page.locator(`.similar-products .product-card-link[data-product-id="${idC}"]`)
  const focusC = await linkC.getAttribute('id')
  await linkC.click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', idC!)
  await expect(page.getByRole('button', { name: 'Kembali ke produk sebelumnya' })).toBeVisible()
  await page.getByRole('button', { name: 'Kembali ke produk sebelumnya' }).click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', idB!)
  await expect(page.locator(`#${focusC}`)).toBeFocused()
  await expect(page.getByRole('button', { name: 'Kembali ke produk sebelumnya' })).toBeVisible()
  await page.getByRole('button', { name: 'Kembali ke produk sebelumnya' }).click()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', acerId)
  await expect(page.locator(`#${focusB}`)).toBeFocused()

  await page.goForward()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', idB!)
  await page.goForward()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', idC!)
  await page.goBack()
  await expect(page.locator(`#${focusC}`)).toBeFocused()
  await page.goBack()
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', acerId)
  await expect(page.locator(`#${focusB}`)).toBeFocused()
})

test('A3 see-all links to taxonomy containing every visible similar product', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)
  const expectedIds = parity.products.find((product) => product.id === acerId)!.a3_contract_similar_ids
  await expect(page.locator('.similar-products .product-card[data-product-id]')).toHaveCount(expectedIds.length)
  const seeAll = page.getByRole('link', { name: 'Lihat semua', exact: true })
  await expect(seeAll).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
  await seeAll.click()
  await expect(page).toHaveURL('/kategori/laptop/laptop-kerja')
  const listingIds = await page.locator('.product-card[data-product-id]').evaluateAll((cards) =>
    cards.map((card) => card.getAttribute('data-product-id')),
  )
  for (const id of expectedIds) expect(listingIds).toContain(id)
})

test('A3 keyboard card activation exposes a visible focus ring and a 44px return target', async ({ page }) => {
  await page.goto('/cari?q=AL14-44P-R1XH')
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  let focusedCard = false
  for (let index = 0; index < 32; index++) {
    await page.keyboard.press('Tab')
    focusedCard = await page.evaluate(() => document.activeElement?.matches('.product-card-link') ?? false)
    if (focusedCard) break
  }
  expect(focusedCard).toBe(true)
  expect(await page.locator('.product-card-link').evaluate((element) => ({
    focusVisible: element.matches(':focus-visible'),
    outlineStyle: getComputedStyle(element).outlineStyle,
    outlineWidth: getComputedStyle(element).outlineWidth,
    focusId: element.getAttribute('id'),
  }))).toMatchObject({ focusVisible: true, outlineStyle: 'solid', outlineWidth: '3px' })
  await page.keyboard.press('Enter')
  await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', acerId)
  const returnTarget = page.locator('.product-return')
  await expect(returnTarget).toBeVisible()
  expect(await returnTarget.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44)
})

test('A3 touch activation opens a product and returns through the 44px context control', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  })
  try {
    await page.goto('http://127.0.0.1:' + (process.env.KLIKGALAXY_TEST_PORT ?? '4173') + '/cari?q=AL14-44P-R1XH')
    const card = page.locator('#product-card-search-kg-acer-al14-44p-r1xh')
    expect(await card.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44)
    await card.tap()
    await expect(page.locator('main.product-detail-page')).toHaveAttribute('data-product-id', acerId)
    const returnTarget = page.getByRole('button', { name: 'Kembali ke hasil pencarian' })
    expect(await returnTarget.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44)
    await returnTarget.tap()
    await expect(page).toHaveURL('/cari?q=AL14-44P-R1XH')
    await expect(page.locator('#product-card-search-kg-acer-al14-44p-r1xh')).toBeFocused()
  } finally {
    await page.close()
  }
})

test('A3 honors reduced-motion preference for page scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(`/produk/${acerId}`)
  const reducedMotion = await page.evaluate(() => ({
    matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
    documentScrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    mainScrollBehavior: getComputedStyle(document.querySelector('main')!).scrollBehavior,
  }))
  expect(reducedMotion).toEqual({ matches: true, documentScrollBehavior: 'auto', mainScrollBehavior: 'auto' })
})

test('A3 preserves the original horizontal Search and Category card layout on mobile', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  })
  const baseURL = `http://127.0.0.1:${process.env.KLIKGALAXY_TEST_PORT ?? '4173'}`
  try {
    for (const route of ['/cari?q=laptop', '/kategori/laptop/laptop-gaming']) {
      await page.goto(`${baseURL}${route}`)
      const geometry = await page.locator('.product-card').first().evaluate((card) => {
        const cardBox = card.getBoundingClientRect()
        const imageBox = card.querySelector('.product-visual')!.getBoundingClientRect()
        const bodyBox = card.querySelector('.product-body')!.getBoundingClientRect()
        return {
          card: { x: cardBox.x, y: cardBox.y, width: cardBox.width },
          image: { x: imageBox.x, y: imageBox.y, width: imageBox.width, height: imageBox.height },
          body: { x: bodyBox.x, y: bodyBox.y, width: bodyBox.width, height: bodyBox.height },
        }
      })
      expect(geometry.image.x, route).toBeLessThan(geometry.body.x)
      expect(Math.abs(geometry.image.y - geometry.body.y), route).toBeLessThanOrEqual(1)
      expect(geometry.body.x, route).toBeGreaterThanOrEqual(geometry.image.x + geometry.image.width - 1)
      expect(geometry.card.width, route).toBeLessThanOrEqual(362)
    }
  } finally {
    await page.close()
  }
})

test('A3 breadcrumbs, global search, skip link and footer remain navigable from the PDP', async ({ page }) => {
  await page.goto(`/produk/${acerId}`)
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  await expect(breadcrumb.getByRole('link', { name: 'Beranda' })).toHaveAttribute('href', '/')
  await expect(breadcrumb.getByRole('link', { name: 'Laptop', exact: true })).toHaveAttribute('href', '/kategori/laptop')
  await expect(breadcrumb.getByRole('link', { name: 'Laptop Kerja' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Detail Produk')
  await expect(breadcrumb.getByText('Detail Produk', { exact: true })).not.toHaveAttribute('href', /.+/)

  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Lewati ke konten utama' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(`/produk/${acerId}#konten`)
  await expect(page.getByRole('main')).toBeFocused()

  const search = page.getByRole('searchbox', { name: 'Cari produk' })
  await search.fill('Rexus DBM-03')
  await search.press('Enter')
  await expect(page).toHaveURL(/\/cari\?q=Rexus\+DBM-03/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rexus DBM-03')
  await page.getByRole('navigation', { name: 'Navigasi kaki halaman' })
    .getByRole('link', { name: 'Beranda KlikGalaxy' }).click()
  await expect(page).toHaveURL('/')
  await page.goto(`/produk/${acerId}`)
  await page.getByRole('navigation', { name: 'Navigasi kaki halaman' })
    .getByRole('link', { name: 'Semua kategori' }).click()
  await expect(page).toHaveURL('/#kategori')
  await expect(page.getByRole('region', { name: 'Jelajahi kategori' })).toBeFocused()
})

test('A3 direct, refreshed, new-tab and forged-state entries use truthful category fallback', async ({ page, context }) => {
  await page.goto(`/produk/${acerId}`)
  await expect(page.getByRole('link', { name: 'Kembali ke kategori' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
  await page.reload()
  await expect(page.getByRole('link', { name: 'Kembali ke kategori' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')

  await page.goto('/cari?q=laptop&brand=acer')
  const sourceCard = page.locator('.product-card-link').first()
  const newPagePromise = context.waitForEvent('page')
  await sourceCard.click({ modifiers: ['Control'] })
  const newTab = await newPagePromise
  await newTab.waitForLoadState()
  await expect(newTab.getByRole('link', { name: 'Kembali ke kategori' })).toBeVisible()
  await expect(newTab.getByRole('button', { name: /kembali ke hasil pencarian/i })).toHaveCount(0)
  await newTab.close()

  await context.addInitScript(() => {
    const state = history.state ?? {}
    history.replaceState({ ...state, idx: 1, usr: { productOrigin: {
      version: 1,
      location: '/cari?q=laptop&brand=acer',
      entryKey: 'forged-entry-key',
      entryIndex: 0,
      productId: 'kg-acer-al14-44p-r1xh',
      focusId: 'product-card-search-kg-acer-al14-44p-r1xh',
    } } }, '')
  })
  await page.goto(`/produk/${acerId}`)
  await expect(page.getByRole('link', { name: 'Kembali ke kategori' })).toHaveAttribute('href', '/kategori/laptop/laptop-kerja')
})
