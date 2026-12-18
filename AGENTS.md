# Project guide

- `app/` contains Expo Router screens; `src/` contains shared UI, canvas, and app logic; `backend/` contains the Node API; `content/` contains exercise data; `tests/` contains automated checks.
- Install dependencies with `npm install`; start Expo with `npx expo start`; run checks with `npm run typecheck`, `npm test`, and `npm run lint`.
- Keep TypeScript strict. Keep secrets on the server. Never put code typing into the student workspace. Preserve handwriting exactly in transcription. Keep hidden tests server-side. Keep integrations swappable and label mocks clearly.
- Stay compatible with Expo Go. Check current official docs before adding packages or calling external APIs. Do not claim physical-device verification or real transcription accuracy without measurements.
