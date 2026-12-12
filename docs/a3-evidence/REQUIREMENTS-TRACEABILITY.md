# A3 Requirements Traceability

**Candidate:** KlikGalaxy Experiment A A3 v0.4.0 local implementation checkpoint; owner visual acceptance recorded 2026-12-12\
**Authority:** A3 Master Execution Instruction Set v1.0 and its mandatory supporting references\
**Status:** All A3 acceptance criteria are mapped to implementation and observed evidence below. The trace records local browser/build checks; it does not claim hosted deployment or participant validation.

## Master acceptance criteria

| ID | Requirement summary | Implementation and evidence | Status |
| --- | --- | --- | --- |
| AC-01 | Resolve each frozen product by exact ID at `/produk/:productId`; do not substitute a similar or stale record. | `src/catalog.ts`, `src/ProductDetailPage.tsx`; the independent 100-row matrix is rendered at every direct route by `e2e/product-detail.e2e.ts` (QA-01). Unknown IDs are checked in QA-11. | PASS |
| AC-02 | Make each existing product card one accessible native link while retaining its A2 presentation. | `src/ProductCard.tsx`, `src/index.css`; Home/Search/Category/Similar activation, keyboard, touch, modifier-click, one-link structure and baseline comparison (QA-02, QA-04, QA-19, QA-21). | PASS |
| AC-03 | Show exact available identity, taxonomy, price and truthful local illustration disclosure with a bounded fallback. | `src/ProductDetailPage.tsx`, `src/ProductImage.tsx`; all 100 expected rows plus four rendered type samples, local asset and fallback checks (QA-01, QA-12, QA-18). | PASS |
| AC-04 | Show no more than four type-priority key specifications, omit missing values and do not invent fillers. | `src/productDetail.ts`; all 100 fixture outputs plus sparse cable/stand and priority assertions (`src/productDetail.test.ts`; QA-13). | PASS |
| AC-05 | Show meaningful full specifications in deterministic order, with safe arrays/primitives, caveats and long-text wrapping. | `src/productDetail.ts`, `src/ProductDetailPage.tsx`, `src/index.css`; 100-row fixture comparison and sparse, empty, metadata, array, primitive, Unicode, long-value, warranty and weight-caveat cases (QA-01, QA-13). | PASS |
| AC-06 | Derive breadcrumb levels from the actual taxonomy and mark the current page as non-link text. | `src/ProductDetailPage.tsx`; Laptop/Laptop Kerja breadcrumb targets and non-linked current label asserted in QA-16. | PASS |
| AC-07 | Return to a validated originating Home, Search, Category or PDP entry, preserving URL, results, scroll and focus; use a truthful fallback otherwise. | `src/productNavigation.ts`, `src/App.tsx`; safe-state unit tests and exact route/filter/history/focus/scroll flows (QA-05–QA-10). Direct, new-tab and forged state use category fallback. | PASS |
| AC-08 | Select and order similar products by the approved tiers; exclude the current item, duplicates and cross-type matches; make “Lihat semua” truthful. | `src/productDetail.ts`, `src/ProductDetailPage.tsx`; all 100 ordered ID lists and malformed/tier/limit/deduplication/zero-result fixtures, product chain and destination containment (QA-01, QA-09, QA-14, QA-15). | PASS |
| AC-09 | Retain the shared A2 shell, global Search, category navigation, skip link, footer and `/cari` behavior. | `src/App.tsx`, existing Search and Category pages; original discovery E2E plus PDP shell checks (QA-17, QA-22). | PASS |
| AC-10 | Support direct and refreshed product URLs, local unknown recovery and a scoped SPA rewrite while retaining prior rewrites and noindex. | `src/App.tsx`, `vercel.json`; direct/reload/new-tab/unknown/wildcard flows and read-only config comparison (QA-10, QA-11, QA-23). Hosted routing was not exercised. | PASS |
| AC-11 | Preserve A2 visual identity and responsive quality, including keyboard focus, reduced motion, local media and the 320px case. | `src/index.css`, 27-case final visual set, six protected storefront comparisons, keyboard/touch and reduced-motion E2E (QA-18–QA-21). | PASS |
| AC-12 | Satisfy the applicable PRD and A2 criteria while preserving all previous discovery behavior. | Original F-01–F-03 tests, counts, filters, campaigns/shelves, history, six A2 reference geometry checks and the added PDP suite (QA-02–QA-22). | PASS |
| AC-13 | Preserve frozen inputs and experiment boundaries; align docs/version, keep dependencies and Git baseline unchanged, and provide review evidence. | `integrity.json`, source diff, `package.json`, `package-lock.json`, branch/HEAD/index checks, README/CHANGELOG, this trace and final report (QA-25). | PASS |

## Existing product requirements retained

The original A2 discovery acceptance remains applicable to the extended storefront. Evidence is the unchanged `e2e/discovery.e2e.ts` and `e2e/storefront.e2e.ts`, executed with the new PDP suite, plus the protected A2 screenshots and the fresh A2 geometry comparison.

| Requirement set | Evidence mapping | Status |
| --- | --- | --- |
| PRD FR-001–FR-005 | ID-level mapping to the existing named test cases and A3 evidence is expanded below. | PASS |
| PRD UXR-01–UXR-07 | ID-level mapping to the existing named test cases and A3 evidence is expanded below. | PASS |
| PRD NFR-001–NFR-003 | ID-level mapping to the existing named test cases and A3 evidence is expanded below. No claim is made for untested browsers or physical devices. | PASS |
| PRD AC-01–AC-13 | Original discovery cases and current A2 baseline are rerun and compared; PDP-specific additions are traced under Master AC-01–AC-13. | PASS |
| A2-VAC-01–A2-VAC-20 | Existing storefront route/data behavior remains covered by the original unit and E2E suites; baseline geometry and rendered count checks are included under QA-21 and QA-22. | PASS |

### Original requirement ID crosswalk

This table names the existing A2 test cases and the A3 QA groups that reran or extended them. The immutable A2 mapping in [`docs/a2-evidence/traceability-matrix.md`](../a2-evidence/traceability-matrix.md) remains the source for its historical visual observations; it was not edited. A3 runs do not convert historical screenshots into new runtime evidence.

| Source ID | Applicable A2 test/evidence | A3 execution evidence |
| --- | --- | --- |
| FR-001 | `F-01 memulai pencarian dari beranda lewat Enter dan tombol dengan hasil yang sama`; `F-02 membuka subkategori, induk dan konteks sebelumnya` in `e2e/discovery.e2e.ts`. | QA-03, QA-04, QA-17; the PDP shared-shell and return cases extend the same entry paths. |
| FR-002 | Both `F-01` Search cases in `e2e/discovery.e2e.ts`; `src/catalog.test.ts` exact model/search projection cases. | QA-03, QA-17, QA-22. |
| FR-003 | `F-02 membuka subkategori, induk dan konteks sebelumnya`; category links and parent/subcategory listing cases. | QA-04, QA-16, QA-17, QA-22. |
| FR-004 | `kategori mendahului kampanye simulasi dan rak memakai produk katalog` in `e2e/storefront.e2e.ts`; protected A2 Home captures. | QA-21, QA-22 and the six-case A2 geometry/count comparison. |
| FR-005 | `F-03 menggabungkan, mengubah, memulihkan, dan mereset filter pencarian/kategori` in `e2e/discovery.e2e.ts`. | QA-05, QA-06, QA-22; QA-05 adds PDP return with the exact filtered Search URL and focus. |
| UXR-01 | `F-01` and `F-02` entry-path cases; A2 Home captures. | QA-02–QA-04, QA-17, QA-21. |
| UXR-02 | Home hierarchy checks in `e2e/storefront.e2e.ts`; protected A2 Home captures. | QA-21, QA-22. |
| UXR-03 | `F-02` parent/subcategory navigation and category breadcrumb cases. | QA-04, QA-16. |
| UXR-04 | `kategori mendahului kampanye simulasi dan rak memakai produk katalog`; protected A2 Home captures. | QA-21, QA-22. |
| UXR-05 | `F-01`, `F-02`, and both `F-03` contexts; search/category status and recovery assertions. | QA-03–QA-10, QA-17, QA-22. |
| UXR-06 | Shared-card and filter comparisons in `F-01`/`F-03`; original Home/Search/Category captures. | QA-02, QA-04, QA-19, QA-21, QA-22. |
| UXR-07 | Original A2 desktop/smartphone browser record `docs/a2-evidence/validation/browser.json`. | QA-20–QA-22; emulated viewports only, with physical device coverage unverified. |
| NFR-001 | Keyboard, visible focus, labels and form-state assertions in `F-01`–`F-03`. | QA-17, QA-19; smoke coverage only, not a screen-reader or full WCAG audit. |
| NFR-002 | Original A2 Chromium viewport evidence and responsive captures. | QA-20, QA-21; six A3 viewports plus 320px reflow. |
| NFR-003 | Frozen catalog assertions in `src/catalog.test.ts`, filter assertions in `src/filters.test.ts`, and the original product-list cases. | QA-01, QA-03–QA-06, QA-12, QA-22; simulated-price disclosure and catalog facts asserted locally. |

The original PRD AC-01–AC-13 retain the individual A2 rows in the linked A2 matrix. Their current A3 regression links are already listed in this document's Master AC table and the original F-01/F-02/F-03 cases above. The original A2-VAC-01–20 retain their exact ID groupings and evidence links in the A2 matrix; A3's direct rerun scope is QA-21/QA-22, not a re-creation of the historical visual audit.

## Acceptance evidence boundaries

- The expected-value oracle was independently generated from the frozen A catalog and the pinned B3 contract before model implementation. It contains 100 products and is checked both by model unit tests and by the production-preview route loop.
- The pinned B3 source/model was reviewed read-only at `373c9e80aaa7e63d2c059eea2f303db61ebc0de1`. Experiment B was not modified and was not rerun as a live browser application; parity claims refer to the pinned contract and independently compared outputs.
- The route/configuration check proves the local build, Vite SPA fallback and static `vercel.json` shape. It does not prove Vercel-hosted rewrite behavior.
- Contrast figures are measured sample pairs from the captured UI, not a complete WCAG audit or certification.
- User research, Useberry, physical devices, Firefox, Safari and a screen reader were outside this execution evidence.
