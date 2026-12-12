# A3 Evidence Index

## Decision and completion records

- [`PROGRESS-CHECKLIST.md`](PROGRESS-CHECKLIST.md) — nine packages, evidence gates, baseline and execution notes.
- [`REPORT.md`](REPORT.md) — final local candidate report and owner-review checkpoint.
- [`REQUIREMENTS-TRACEABILITY.md`](REQUIREMENTS-TRACEABILITY.md) — Master AC-01–AC-13 and retained PRD/A2 mapping.
- [`QA-RESULTS.md`](QA-RESULTS.md) — QA-01–QA-25 results, commands, defects found/fixed and verification limits.
- [`EVALUATION-METRICS.md`](EVALUATION-METRICS.md) — completion, conformity, design, test and time measures; no participant metrics inferred.
- [`integrity.json`](integrity.json) — baseline and final SHA-256 evidence for protected inputs and Git index.

## Requirements and parity oracle

- [`../A3-PRODUCT-DETAIL-SPEC.md`](../A3-PRODUCT-DETAIL-SPEC.md) — A-adapted implementation contract.
- [`PARITY-MATRIX.md`](PARITY-MATRIX.md) and [`PARITY-MATRIX.json`](PARITY-MATRIX.json) — independently derived expected outputs for each of the 100 frozen product IDs.
- [`../PRD.md`](../PRD.md) — shared baseline product requirements; protected from modification.

## Implementation and regression coverage

- `src/ProductDetailPage.tsx`, `src/ProductImage.tsx`, `src/productDetail.ts` — PDP layout, bounded local media and deterministic catalog projection.
- `src/productNavigation.ts` and `src/App.tsx` — validated origin state, focus/scroll restoration, routes and shared shell.
- `src/productDetail.test.ts`, `src/productNavigation.test.ts`, `e2e/product-detail.e2e.ts` — model, navigation and browser evidence.
- Existing `e2e/discovery.e2e.ts` and `e2e/storefront.e2e.ts` — original discovery and A2 regression coverage.

## Screenshot and measurement sets

- [`screenshots/`](screenshots/) — protected baseline captures and baseline measurements.
- [`screenshots/visual-checkpoint/`](screenshots/visual-checkpoint/) — T-05 implementation review screenshots.
- [`screenshots/a3-t07-preview-v0.3.0/`](screenshots/a3-t07-preview-v0.3.0/) — production-preview T-07 set captured after the mobile A2 layout correction and before the metadata-only version change; it contains 27 cases / 54 PNGs, `visual-metrics.json` and `discovery-regression.json`.
- [`screenshots/a3-final-v0.4.0/`](screenshots/a3-final-v0.4.0/) — final-version production-preview captures; generated at T-09.

Playwright reports, logs, traces and build outputs are kept under ignored `.playwright-results/` rather than committed historical `test-results/`. The final run directory is `.playwright-results/a3-t09-final-preview/`.

## External and protected references

- Master Execution Instruction Set: Notion page `43323830bffe81f380a1dcf523472a74`, revision v1.0; read before implementation, not modified.
- Functional reference: Experiment B B3 pinned at `373c9e80aaa7e63d2c059eea2f303db61ebc0de1`; read-only source/model and required supporting materials. Experiment B was not modified or live-rerun.
- Baseline source: Experiment A branch `development`, HEAD `bbfcd03147668469131a0f782edee1c16150d9aa`; the index and HEAD remain unchanged at the owner-review checkpoint.
