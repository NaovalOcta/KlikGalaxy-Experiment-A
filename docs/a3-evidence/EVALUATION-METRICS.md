# A3 Candidate Evaluation Metrics

**Checkpoint:** A3 v0.4.0 local candidate\
**Measurement source:** independent parity fixture, local production-preview test output, protected A2 visual baseline and package/Git integrity audit.

| Dimension | Measure | Observed result |
| --- | --- | --- |
| Completeness | Master work packages | 9/9 complete at owner-review checkpoint. |
| Completeness | Master acceptance criteria | 13/13 PASS. |
| Completeness | Master QA scenarios | 25/25 PASS. |
| Completeness | Product identity/routes | 100/100 IDs, direct local routes and full expected-output comparisons. |
| Conformity | Key and detailed specification outputs | 100/100 model fixtures and production-preview route assertions match independent expected rows. |
| Conformity | Similar-product IDs/order | 100/100 ordered outputs match; malformed edge cases separately cover A3's non-null-subcategory rule. |
| Conformity | Pinned B3 reference | A3 ordered outputs match the pinned B3 behavior for all 100 real records; comparison is source/model based, not a second live B run. |
| Design continuity | Protected A2 Home/Search/Category boxes | 6 viewport/route comparisons; maximum absolute box delta 0 px; 8/51/24 product counts retained; no horizontal overflow. |
| Responsive coverage | PDP visual cases | 27 route/state/viewport cases with viewport and full-page captures (54 PNGs); includes 320, 360, 390, 768, 1024, 1440 and 1920 px widths. |
| Visual quality | Captured overflow/media diagnostics | No horizontal or measured text overflow; local media decoded; no external requests. Forced image aborts are expected in fallback cases. |
| Contrast sampling | Selected foreground/background pairs | Minimum 3.39:1 at control boundary; sampled normal text >4.5:1 and focus/control boundaries >3:1. Sampling is not a complete WCAG audit. |
| Testing | Vitest | 36/36 pass. |
| Testing | Playwright E2E | 59 pass, 1 intentional skip out of 60; the all-100 route sweep runs in desktop and is skipped once in smartphone. |
| Testing | Static quality gates | Typecheck, lint and production build pass. Build retains the advisory 608.45 kB minified/135.68 kB gzip JavaScript chunk warning. |
| Protected inputs | Frozen catalog/assets/historical evidence | 104 inventoried protected files compared against the pre-A3 SHA-256 baseline; see `integrity.json`. |
| Revision/development time | Reported goal duration and measured checkpoint span | The release review notes a goal-tracker duration of approximately 2 h 35 min; the underlying tracker snapshot was not retained in these candidate artifacts, so it is source-reported and not an independent active-time measurement. Baseline inventory: 2026-12-11 15:18:49 UTC. Final evidence review: 2026-12-12 00:46:49 UTC. The recorded baseline-to-evidence wall-clock span is 9 h 28 min and includes pauses. Active engineering time was not separately measured. Integrity hash capture timestamp is recorded in `integrity.json`. |
| Research outcomes | Task success, duration, satisfaction, preference | Not measured. No participant data or Useberry integration was in scope. |

## Interpretation

These measures describe implementation completeness, data-contract conformity, visual regression, and checks performed in one local browser environment. They do not estimate user task success, prove accessibility certification, establish hosted behavior, or compare live B3 and A3 interactions.
