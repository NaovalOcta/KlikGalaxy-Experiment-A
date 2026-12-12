# A3 QA Results

**Candidate:** local A3 v0.4.0\
**Browser:** Microsoft Edge Chromium, headless Playwright; desktop 1440×900 and smartphone emulation 390×844\
**Build target:** local Vite production preview; no hosted deployment\
**Result:** all 25 Master QA items pass. One test is intentionally skipped in the smartphone project because the exhaustive 100-route sweep runs in the desktop project.

## Commands and aggregate result

Final commands after version alignment are recorded below. `.playwright-results/` is ignored task output; preserved A2/A1 evidence under `test-results/`, `docs/a1-evidence/` and `docs/a2-evidence/` was not rewritten.

| Check | Final command / scope | Result |
| --- | --- | --- |
| Unit tests | `npm.cmd test` | PASS — 36 tests across the original catalog/filter/storefront tests and A3 product-detail/navigation tests. |
| TypeScript | `npm.cmd run typecheck` | PASS. |
| Lint | `npm.cmd run lint` | PASS. |
| Production build | `npm.cmd run build -- --outDir .playwright-results/a3-final-dist` | PASS. Vite emits its advisory because the final JavaScript bundle is 608.45 kB minified / 135.68 kB gzip, above the 500 kB threshold. A2 also had this class of advisory. The build passes; no dependency or bundle-splitting refactor was introduced. |
| Browser E2E | `KLIKGALAXY_TEST_PORT=4255 KLIKGALAXY_BROWSER=msedge npm.cmd run test:e2e -- --workers=1 --output .playwright-results/a3-t09-final-preview` (PowerShell environment assignments used in execution) | PASS — 60 total, 59 passed, one intentional smartphone skip. The desktop project executes all 100 direct product routes. |
| Focused reduced motion | `npm.cmd run test:e2e -- --grep reduced-motion --workers=1` on the local production preview | PASS — 2/2 viewport projects; included again in the final full run. |
| Static hosting configuration | Compare working `vercel.json` to `HEAD:vercel.json` | PASS — exactly one scoped product rewrite added; prior Search/category rewrites and `X-Robots-Tag: noindex, nofollow` retained. |

The final browser suite was run against a local production build at `127.0.0.1:4255`, not the Vite development server. E2E output and trace data are retained in `.playwright-results/a3-t07-final-preview/`; final-version output is retained in `.playwright-results/a3-t09-final-preview/`.

## Master QA checklist

| ID | Scenario / required observation | Evidence | Result |
| --- | --- | --- | --- |
| QA-01 | Direct routes for all 100 IDs return 200 and exact name, title, price, taxonomy, key/full specs, local media disclosure and ordered similar IDs. | `e2e/product-detail.e2e.ts` all-ID matrix loop; `PARITY-MATRIX.json`; desktop production-preview run. | PASS — 100/100. |
| QA-02 | Both Home shelves open the exact product; duplicate product card IDs/focus targets remain distinct and the source is restored. | Home-shelf origin case in `e2e/product-detail.e2e.ts`; A2 screenshot comparison. | PASS. |
| QA-03 | `laptop` retains 51 results; exact-model Search opens and returns to the same item. | Search return E2E and original F-01 suite. | PASS — 51 results. |
| QA-04 | Each parent and all five child category routes preserve counts and open the exact product. | Taxonomy matrix E2E plus original F-02; frozen category records and `e2e/product-detail.e2e.ts`. | PASS — Laptop parent 51 (Laptop Kerja 27, Laptop Gaming 24), SSD 26, Kabel Daya 20, Dudukan Laptop 3; 3 parent routes and 5 child routes. |
| QA-05 | Filtered Search retains exact URL/result, chips, scroll and focus on return. | Filtered-search return E2E. | PASS — one Acer result. |
| QA-06 | Filtered Category return, individual chip removal, reset and history preserve the route and result list. | Filtered-category return E2E and original F-03 suite. | PASS. |
| QA-07 | Deep-list return restores activated-card focus and scroll within 8 CSS px. | Deep-scroll/focus restoration E2E. | PASS. |
| QA-08 | Home origin and `#kategori` navigation restore the intended Home section and shelf context. | Home-shelf origin E2E; PDP shared-shell `#kategori` E2E. | PASS. |
| QA-09 | Similar-product A→B→C chain returns through focus and supports browser Back/Forward. | Similar-chain E2E. | PASS. |
| QA-10 | Direct, refresh, new-tab and forged/stale origin state choose a safe local fallback. | Direct/reload/new-tab/forged-state E2E and navigation unit tests. | PASS. |
| QA-11 | Unknown product IDs show recovery without stale content; unrelated wildcard routes still return to Home. | Unknown-product and wildcard E2E. | PASS. |
| QA-12 | Laptop, SSD, power cable and laptop stand each render the required PDP structure. | Four-type overview/media/spec E2E and 100-row fixture matrix. | PASS — 4/4 types. |
| QA-13 | Sparse values, arrays, null/blank/empty values, long Unicode text, weight caveat and warranty qualification are safe and truthful. | `src/productDetail.test.ts`; long-text visual case. | PASS. |
| QA-14 | Similar-product tiers/order, limit, exclusion, deduplication, cross-type conflicts, null subcategories and zero/fewer-than-four cases behave per A3 contract. | Similar-product model unit fixtures; 100 ordered expected ID rows. | PASS. |
| QA-15 | “Lihat semua” leads to taxonomy containing all displayed similar products. | See-all route E2E and model destination fixtures. | PASS. |
| QA-16 | Breadcrumb matches actual parent/child taxonomy and current page is not a link. | Breadcrumb E2E and all-ID taxonomy oracle. | PASS. |
| QA-17 | Global Search Enter/button/empty recovery, skip link, footer and shared category navigation remain usable. | Original discovery E2E and PDP shared-shell E2E. | PASS. |
| QA-18 | Primary media fallback, terminal failure, product switch, local-only request behavior and all 26 protected assets are verified. | Product-image E2E and visual metrics; `asset-manifest.json`. | PASS — 26/26 assets decoded; external request count 0; failures only in forced-abort cases. |
| QA-19 | Keyboard focus, native single link, accessible name, modifier/new-tab, touch target and reduced motion are verified. | Keyboard, direct/modifier new-tab, touch, 44px control and reduced-motion E2E. | PASS. |
| QA-20 | Acer and representative product types are checked from 320px through 1920px, with mobile/tablet/desktop layouts and screenshots. | 27-case full-page/viewport capture; `visual-metrics.json`. | PASS — no horizontal/text overflow in captured cases. |
| QA-21 | Original Home/Search/Category pages at 1440×900 and 390×844 match A2 baseline boxes and counts. | `discovery-regression.json`, six protected baseline captures. | PASS — six comparisons, maximum box delta 0 px; no overflow. |
| QA-22 | Original result counts, campaigns/shelves, filters, validation, reset and history remain intact. | Original `discovery.e2e.ts` and `storefront.e2e.ts`; visual count regression. | PASS — desktop and smartphone suites. |
| QA-23 | Local production-preview routes/assets, console/request diagnostics and static Vercel config are checked. | Production-preview E2E, visual metrics, static JSON comparison. | PASS locally. Hosted routing remains unverified. |
| QA-24 | Original plus new unit/E2E, typecheck, lint and build are run with all skips/failures explained. | Commands and output directories above; final output index. | PASS — 36 unit; 59 E2E pass, 1 intentional desktop-only matrix skip in smartphone. |
| QA-25 | Protected-input hashes, branch/HEAD/index, dependency versions, docs and final version alignment are verified. | `integrity.json`, final source audit, `package.json` / lockfile, progress checklist. | PASS — 104/104 protected files match baseline; HEAD/index unchanged; package and lock root metadata are `0.4.0`, all other manifest/lock data matches HEAD. |

## Design-hook triage — 2026-12-12

- The Impeccable hook reported one `side-tab` finding at `src/index.css:388` with attribution unknown. Inspection of the simulated-price callout and existing desktop/narrow-phone captures confirmed an intentional blue-soft panel with a blue emphasis edge; no CSS change was made.
- `.impeccable/config.json` contains a local, untracked `side-tab` ignore with `value: "*"` scoped to `src/index.css`. This is rule-wide within that file, not occurrence-specific. The reported finding at `src/index.css:388` was reviewed as the intentional simulated-price panel. The CSS-only rerun suppressed that rule; it is not evidence of a clean parsed-page audit, because parsed-page rules were not run. The local configuration is excluded from release staging and was not changed as part of the documentation corrections.

## Release preparation clarification — 2026-12-12

- QA-04 count wording was corrected: 51 is the Laptop parent total, composed of 27 Laptop Kerja and 24 Laptop Gaming; the other parent totals are SSD 26 and Aksesori 23 (Kabel Daya 20 plus Dudukan Laptop 3). This changes documentation only; the frozen dataset and passing route assertions are unchanged.
- The owner accepted the three submitted desktop captures (Advan Air Neo Core 5 320, Kingston NV3 1TB, and Datafast CPU 3M) on 2026-12-12. This records local visual approval only; it does not imply hosted or physical-device verification.
- The local Impeccable configuration is not staged. The committed evidence preserves the detector limitation and disposition without adding machine-local tooling configuration.

## Visual, regression and diagnostic findings

- Captures were generated for Home, Search, Category, four product types, unknown route, filtered return, keyboard focus/open, forced media fallback/terminal failure, and the longest frozen detail value. Acer uses 360×800, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 and 320×800. Representative SSD/cable/stand pages use phone and desktop sizes. Each case retains viewport and full-page PNGs.
- The first A3 mobile comparison detected that the new single-link wrapper changed Search and Category cards from A2's horizontal image/text layout to a vertical stack. The CSS grid span was corrected; all six Home/Search/Category baseline box comparisons then measured 0 px maximum delta, with original counts 8, 51 and 24 and no horizontal overflow. This was a found-and-fixed defect, not a waived criterion.
- The first media-failure test intercepted the application's JavaScript bundle as well as images. The test matcher was narrowed to product/fallback asset paths, then fallback and terminal states passed. No app change was needed for that harness issue.
- Captured sampled contrast pairs range from 3.39:1 at a control boundary to 16.88:1 for dark text on white; sampled normal text exceeds 4.5:1 and focus/control boundaries exceed 3:1. This limited sampling is not a complete WCAG audit.
- Expected console/network failures are only deliberate image request aborts in media-fallback cases. No external requests or unexpected visual diagnostics were observed.

## Verification limits

- No Vercel deployment or hosted route was performed. JSON configuration preservation is a static check only.
- The B3 comparison uses the pinned implementation/specification and independent expected-output fixture. No live Experiment B browser run was part of this local execution.
- Browser evidence is Microsoft Edge Chromium with emulated phone and desktop/tablet viewports. Safari, Firefox, physical devices, real screen readers and participant research were not run.
- No participant outcome, usability score or Useberry data was collected or inferred. Contrast sampling does not establish WCAG conformance.

## Completion-audit rerun — 2026-12-12

- Fresh `npm.cmd test`: **36/36 PASS**; `npm.cmd run typecheck`: **PASS**; `npm.cmd run lint`: **PASS**; production build to `.playwright-results/a3-final-dist`: **PASS**. The build retains Vite's existing bundle-size advisory (608.45 kB minified / 135.68 kB gzip).
- Fresh Microsoft Edge Chromium run against that exact production-preview directory at `127.0.0.1:4255`: **59 passed / 1 intentional smartphone skip (60 total)**. The desktop project passed the exhaustive matrix for all 100 direct product routes. Playwright output: `.playwright-results/a3-final-audit-20261212-correct-preview/`.
- The first audit attempt previewed the default `dist/` while the fresh build was in `.playwright-results/a3-final-dist/`; PDP checks therefore showed the older Home app. That run was stopped after inspecting its error context in `.playwright-results/a3-final-audit-20261212/`. No product source changed; the preview was restarted with the correct output directory and the full suite passed.
- The corrected preview was stopped after the run. This audit performed no hosted deployment or external write.
