# Physician Copilot — E2E, Smoke & Functional Testing

Full QA coverage of a healthcare SaaS — Playwright automation for the web interface, API validation, smoke testing per release, and functional testing of the iOS and Play Store apps.

## What's in this repo

| Path | Contents |
|------|----------|
| `docs/test-plan.md` | Test plan — scope, types, entry/exit criteria |
| `tests/auth.spec.ts` | Playwright: auth flow + CORS validation |
| `tests/api-contracts.spec.ts` | Playwright: backend contract tests |
| `tests/smoke.spec.ts` | Smoke suite for pre-release checks |
| `.github/workflows/ci.yml` | GitHub Actions CI pipeline |

## Results

| Metric | Value |
|--------|-------|
| Test cases across all surfaces | 80+ |
| CI integration | GitHub Actions |
| Backend contracts validated | CORS, auth, serialization |
| Platforms tested | Web, iOS, Android |

## Stack

Playwright · Postman · GitHub Actions · TestFlight · Play Store · REST API
