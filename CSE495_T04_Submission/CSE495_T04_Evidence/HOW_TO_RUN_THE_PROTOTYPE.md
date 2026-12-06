# How to run the prototype and the validation suite

Source folder: the team's project folder (SuthoSathi). Requires Node.js 18+.

1. `npm install` in the project root (run it in `server/` and `client/` too if their node_modules are missing).
2. Copy `server/.env.example` to `server/.env`. MongoDB is optional: without `MONGODB_URI` the server uses an in-memory store (data resets on restart). The AI model is optional: set `AI_GATEWAY_API_KEY` (Vercel AI Gateway) or `AI_BASE_URL` + `AI_API_KEY` (any OpenAI-compatible host) to use the open-weights model `alibaba/qwen3-next-80b-a3b-instruct` (fallback `openai/gpt-oss-120b`); without a key the assistant uses its built-in safe answers. Emergency and prescription checks always run first.
3. From the project root run `npm run dev`: it starts the server (port 5000) and the client (http://localhost:5173) together.
4. Demo login: demo@shusthoshathi.ai / DemoUser123!
5. Validation suite (server running): `cd server && AI_RATE_LIMIT_PER_MIN=200 node src/validationTests.js after` writes `validation-results-after.json`.

What is functional: sign-in, family members, medicines with daily schedule and taken/missed log, in-app and browser reminders while the page is open, appointments, emergency contacts, bilingual UI, AI assistant with emergency redirect.
What is proposed only: push notifications when the page is closed, SMS fallback, prescription vault, payments, other Figma modules.

## Live version

- Website: https://shusthoshathi-ai.vercel.app (frontend and Express API both on Vercel; the AI model is reached through Vercel AI Gateway with the deployment's own token).
- Install on a phone: open https://shusthoshathi-ai.vercel.app/install and tap **Get the app** (Android: Install; iPhone: Share > Add to Home Screen). There is no Play Store release.
- Demo login: demo@shusthoshathi.ai / DemoUser123!
