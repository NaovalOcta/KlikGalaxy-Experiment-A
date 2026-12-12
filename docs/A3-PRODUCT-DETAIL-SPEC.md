# A3 Product Detail Specification

**Project:** KlikGalaxy Experiment A\
**Revision:** 1.0, execution supplement\
**Target:** local A3 v0.4.0 candidate\
**Functional reference:** Experiment B B3 specification and source pinned at `373c9e80aaa7e63d2c059eea2f303db61ebc0de1`\
**A baseline:** A2 v0.3.0, `development` at `bbfcd03147668469131a0f782edee1c16150d9aa`\
**Status:** A3 implementation contract; does not replace or retroactively amend the common PRD.

## Authority and intent

This document applies the invoked A3 Master to the existing Experiment A codebase. The shared PRD v1.2 continues to govern original discovery behavior, the Frozen Dataset v1.0.0 governs product facts, A2 source and evidence govern Experiment A presentation and interactions, and the pinned B3 specification, implementation and test evidence govern Product Detail Page behavior and information only. This is a post-comparison extension, not a claim that the original A/B treatments were equivalent.

The A3 PDP is available for each of the 100 Frozen product IDs at `/produk/:productId`. It preserves A2's navy, blue and yellow identity, typography, shared shell, local illustrative assets, price formatter, search route (`/cari`), category routes and discovery ranking/results. It introduces no commerce flow, account, tracking, new asset, backend, dependency or changes to Experiment B.

## Product and route contract

- Resolve a product by exact immutable ID from the existing catalog. Never fuzzy-match an unknown ID or return stale details. An unknown product-shaped route renders an Indonesian recovery page with working Beranda and Cari produk actions. The unrelated wildcard redirect remains unchanged.
- Keep the existing `createBrowserRouter` and shared layout. The PDP uses the existing header, SearchForm, main navigation, skip link target `#konten`, footer and disclosure. Preserve one `<main>` and one page `<h1>`.
- On the PDP, set the document title using A's title convention. Use native router links for navigation and a scoped Vercel rewrite for `/produk/:productId` only. Retain existing `/cari` and category rewrites plus the `X-Robots-Tag: noindex, nofollow` header.
- Add one accessible, block-level native link per product card in Home shelves, Search, parent and child Category listings, and Similar Products. Keep each A2 card's existing content, media, full name, price, geometry and mobile horizontal form; do not add a second detail button or nested interactive controls.

## PDP content and information order

1. Shared A2 header and skip link.
2. Breadcrumb `Beranda > [parent] > [child if present] > Detail Produk`; taxonomy links derive from actual category records and the current page is not a link. Omit missing levels safely.
3. Contextual return link. Prefer the validated originating Home, Search, Category or PDP history entry; otherwise link to the actual subcategory, parent or Home and label the destination truthfully.
4. Overview: A local representative image or a bounded fallback, full product name as H1, available brand and model, product type and taxonomy, `formatRupiah(price_idr)`, and the `Harga simulasi` label. Do not infer a model, stock, promotion or purchase action.
5. Key specifications: at most four available values in the product-type-specific priority below. Skip absent values; do not fill empty slots with guesses. If none are available, show a concise unavailable state.
6. Full specifications: every meaningful non-empty technical attribute in deterministic order, followed by unknown meaningful technical keys in ascending code-unit key order. Render arrays as lists, safely render supported primitive values, allow long and Unicode text to wrap, omit null/blank/empty values, and exclude provenance/media metadata. Keep the exact caveat in `weight_listing` as `Berat pada listing` and retain warranty qualifications. Show `Spesifikasi lengkap` and `Kelengkapan spesifikasi mengikuti data katalog yang tersedia.`
7. Similar Products: at most four eligible products, using the A2 ProductCard and native links. Omit the section when none exist; any `Lihat semua` link must cover every displayed item.

### Key specification priority and labels

| Product type ID | Priority keys (first available values, maximum four) |
| --- | --- |
| `laptop` | `processor`, `memory`, `storage`, `display`, `graphics` |
| `ssd` | `capacity`, `interface`, `form_factor`, `performance` |
| `kabel-daya` | `connector`, `length`, `power`, `compatibility`, `material` |
| `dudukan-laptop` | `compatibility`, `feature`, `material` |

Use the pinned B3 Indonesian labels: Prosesor, RAM, Penyimpanan, Layar, Grafis, Kapasitas, Antarmuka, Form factor, Performa, Konektor, Panjang kabel, Daya, Kompatibilitas, Fitur, Material, Port, Konektivitas nirkabel, Keyboard, Webcam, Speaker, Baterai, Sistem operasi dan perangkat lunak, Garansi, Berat pada listing and Warna varian.

### Full specification order

| Product type ID | Order |
| --- | --- |
| `laptop` | `processor`, `memory`, `storage`, `graphics`, `display`, `keyboard`, `ports`, `wireless`, `webcam`, `speakers`, `battery`, `operating_system_and_software`, `warranty`, `weight_listing`, `variant_color` |
| `ssd` | `capacity`, `form_factor`, `interface`, `performance` |
| `kabel-daya` | `length`, `power`, `connector`, `compatibility`, `material` |
| `dudukan-laptop` | `feature`, `compatibility`, `material` |

### Similar-product rule

Exclude the active product and de-duplicate before the limit. Tier 1 is the same non-empty subcategory, tier 2 is the same `product_type_id`; never include complementary types. Sort each tier by ascending product ID using deterministic code-unit comparison. Do not treat two missing subcategories as a match. Flag cross-type taxonomy conflicts. Compare the ordered results for all 100 products against the pinned B3 behavior; document malformed hypothetical fixtures separately from real catalog parity. The pinned B3 implementation compares subcategory IDs directly, so two null values would match there; the A3 Master explicitly rules that out. The actual Frozen records all have non-empty subcategories, and the independent all-ID comparison records that the two algorithms return identical lists for all real products.

## Navigation history and focus

Preserve exact same-app origin URL, including search query, min/max/brand filters and hash; result identity/order, scroll X/Y, and focus on the activated card. Use native router history semantics for Back/Forward, including a chain through similar PDPs. Record entry state before unmount, identify it through router entry identity, and require a validated internal origin descriptor plus a matching in-memory entry and prior-entry relationship. Do not trust `history.length`, referrer, forged router state or external/protocol-relative URLs alone. Bound in-memory history, use no persistent browser storage or tracking, and ensure direct entry, reload and new tab have an honest local fallback.

The shared layout's normal scroll-to-top and listing heading focus must not overwrite genuine POP restoration. Ordinary A2 navigation, filter push behavior and `/#kategori` focus behavior remain intact. Restore focus without scrolling, then restore scroll after the layout is stable. Record browser limitations if observed.

## A2-adapted visual contract

Use existing A2 tokens and components: navy `#101e36`, blue `#1746a8`, strong blue `#123481`, soft blue `#e9f0ff`, yellow `#ffce56`, canvas `#f5f7fa`, white surfaces, line `#d7dfeb`, ink `#101d32`, muted `#4e5c70`, focus `#2460d4`, 12px surface radius, 8px control radius, Bahnschrift/Segoe UI/system display stack, Segoe UI/system body stack, and the existing 1280px `.shell` with its responsive gutters. Reuse A's buttons, headings, cards, price treatment and footer. Do not copy B's navigation, price panel, PDP styling, assets or mobile listing-card treatment.

**Desktop concept (not a pixel-perfect approved mockup):**

```text
┌────────────────────────────── Existing A2 header ──────────────────────────────┐
│ Breadcrumb                                              Contextual return link  │
│ ┌─────────────────────── Overview (40–45%) ───────────────────────────────────┐ │
│ │ [stable local illustration] │ Full product name (H1)                        │ │
│ │ [disclosure]                │ Brand · model; type and taxonomy              │ │
│ │                             │ Blue A2 price; Harga simulasi                 │ │
│ │                             │ Key specifications in a 2×2 grid             │ │
│ └─────────────────────────────┴───────────────────────────────────────────────┘ │
│ Full specifications: readable label/value rows, natural height and wrapping    │
│ Similar products: up to four existing A2 cards                                 │
└────────────────────────────── Existing A2 footer ──────────────────────────────┘
```

**Mobile reading order:** breadcrumb, return link, media and disclosure, identity, price, key specifications, full specification rows, Similar Products, shared footer. At narrow widths stack columns and rows as needed; keep content visible without fixed-height clipping or horizontal page overflow. Existing Search and Category cards stay horizontal on phones.

**Design critique before implementation:** A2 uses generous white surfaces on a light gray canvas, restrained blue actions/prices, navy headings and yellow only as an accent. A product page can extend those primitives with a single two-column overview, 2×2 key-spec tiles, and calm label/value rows. The imagery is representative and must remain disclosed. Long names and values need natural wrapping, stable media dimensions, and a deliberate one-column transition near the existing 1100/900/700px breakpoints. A small smartphone should retain two key-spec columns only when labels and values remain readable; otherwise use one column. The recommendation shelf may reuse the familiar homepage grid when width permits.

## Media, accessibility and responsive behavior

- Resolve images from A's existing manifest, `mappedProductVisuals`, `subcategoryFallbacks` and `assetUrl`. Use primary → mapped fallback → subcategory fallback, de-duplicated and bounded; reset image failure state when the product changes. Never hotlink `source_url`, create/acquire assets, stretch an image, or present representative art as a verified photo. Keep `Ilustrasi produk` disclosure; terminate at `Ilustrasi tidak tersedia` when necessary.
- Use semantic landmarks/headings, visible keyboard focus and a product-specific link name. Maintain native Enter/modifier/new-tab behavior, usable touch controls (44×44 CSS px target for primary controls), reduced-motion support, 320px reflow, WCAG AA contrast targets and no duplicate focus stops. Smoke evidence must not be described as full WCAG or screen-reader certification.
- Verify 360×800, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. Check Acer at all six; check the other three representative product types at 390×844 and 1440×900; separately inspect 320px reflow.

## A3-to-B3 parity and protected differences

| B3 information/behavior contract | A3 adaptation and evidence target |
| --- | --- |
| Exact product route and unknown recovery | `/produk/:productId` in A's router and scoped rewrite; `/cari` retained. |
| Taxonomy path and origin return | A's existing category IDs/URLs, exact A query/hash context, native POP, scroll and focus. |
| Full product identity, simulated price and local media | Frozen fields, A `formatRupiah`, A2 visual manifests and truthful illustration disclosure. |
| Type-aware Key Specs and full specs | Ordered keys above, all meaningful values, safe missing/array/long-value handling. |
| Similar item tiers, order and see-all | Frozen IDs, same-subcategory then same-type, maximum four; truthful A taxonomy destination. |
| Card-to-detail navigation | One native link on every A surface with existing card presentation retained. |
| Responsive and keyboard behavior | A2 tokens/components, six required viewports and keyboard/focus checks. |
| B discovery, appearance, assets, telemetry and Useberry | Explicitly out of scope; no claim of whole-application parity. |

## Required verification and traceability

The execution checklist and evidence live in `docs/a3-evidence/`. The run must cover all 100 exact routes, all 100 ordered model outputs and similar IDs, Home/Search/parent/child Category contexts, filtered origins, history/scroll/focus, direct/reload/new-tab/unknown routes, media failure, four product types, all six viewports plus 320px reflow, original PRD/A2 regressions, production preview, accessibility checks, protected inputs, dependency graph, Git HEAD/index and final version metadata.

The governing AC and QA IDs remain those in Master v1.0. `REQUIREMENTS-TRACEABILITY.md` maps each AC and QA group to executable tests and evidence. `PARITY-MATRIX.md` contains the per-product expected and rendered data. `integrity.json` records pre/post protected input hashes and index fingerprint. Hosted deployment, owner visual approval, Useberry, participant testing and manual Git operations remain deferred at the local owner-review checkpoint.
