# Test Plan — Physician Copilot

## Scope
Web application (physiciancopilot.com), iOS app (TestFlight), Android app (Play Store internal track).

## Test Types
| Type | Surface | Tool |
|------|---------|------|
| E2E functional | Web | Playwright |
| API contract | Web API | Playwright request API |
| Smoke | Web, iOS, Android | Playwright + manual |
| Backend validation | API | Playwright request API |
| Mobile functional | iOS, Android | Manual (TestFlight / Play Store) |

## Entry Criteria
- Staging environment deployed and accessible
- Test credentials provisioned
- API documentation available for contract tests

## Exit Criteria
- All smoke tests green
- API contract tests passing in CI
- No CRITICAL bugs open on any surface
- Mobile smoke completed on iOS and Android

## Backend Contract Checklist
- [ ] CORS: `access-control-allow-origin` returns correct domain
- [ ] Auth: 401 on missing token, 401 on invalid token (not 500)
- [ ] Serialization: date fields are ISO 8601 strings
- [ ] Error responses always include `message` field
