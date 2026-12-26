# Working in remitgrid-web

For anyone changing this repo, person or coding agent.

## Read first

1. `HANDOFF.md`: where things stand and the next step.
2. `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`.
3. `docs/DESIGN.md` before changing anything on screen.

## Local checks (all must pass before a pull request)

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

## Rules

- Only `lib/stellar.ts` talks to the network. Testnet only.
- All text shown to users lives in `messages/en.json`.
- Components use the colour tokens in `app/globals.css`, never literal colours.
- Amounts are integers in the asset's smallest unit (`bigint` or string), never floats.
- Keys stay in the user's wallet. Every `NEXT_PUBLIC_` value is public; never put a secret in one.
- Check changed screens at 400 px and 1280 px, in light and dark mode.
- A new dependency needs a one-line reason in the pull request.
- One logical change per pull request, in Conventional Commits.
