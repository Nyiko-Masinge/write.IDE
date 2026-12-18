# Build plan

## Structure

`app/` Expo Router routes; `src/canvas/` stroke model and drawing; `src/components/` UI; `src/languages/` language registry; `backend/` API, provider interfaces and adapters; `content/` track JSON; `tests/` automated tests; `docs/` device and privacy notes.

## Data and API

Exercise data: id, track, title, difficulty, description, examples, per-language starter, visible tests, server-only hidden tests, hints. Users authenticate through Supabase; progress and stroke documents are user-owned. API: `POST /v1/transcribe`, `POST /v1/run`, `GET /v1/exercises`, `PUT /v1/progress`. Transcribe and run endpoints require auth and per-user limits. Hidden tests never leave backend.

## Phases

1. Canvas: Expo Go app, ink controls, gesture navigation, autosave, settings; done when automated tests pass and DEVICE_TESTS.md tablet checks pass manually.
2. Python conversion: backend-only swappable vision adapter, changed-region interface, sample tool/report; accuracy numbers only after real labeled samples.
3. Python execution: backend-only Judge0 adapter, bounded resource use, visible and hidden server tests.
4. Java and C#: registry-only additions after current runner versions are confirmed.
5. Content, progress, accounts: 15 original data-driven exercises, auth, minimal profile and progress.
6. Multi-class OOP exercises, accessibility, layout and polish.

Progress: initial scaffold pending. No services, credentials, or physical tablet available. Implement local development adapters clearly marked as mocks; never represent them as real results.
