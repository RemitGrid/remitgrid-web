# Handoff

The state of this repo for whoever works on it next. Rewrite it at the end of a working session; keep it under one screen.

Last updated: 2026-12-26

## Status

M0 is done: a Next.js app with a placeholder home page, `lib/stellar.ts` (network configuration only), local checks, CI and security workflows, and templates. No SDK, tracker or demo yet; those are M3.

## Next step

`packages/sdk`: `transferId()` and the escrow client (`lock`, `refund`, `get`) with tests. It needs the testnet contract id from `remitgrid-contracts/deployments/testnet.json`, which does not exist yet.

## Things that will bite you

- TypeScript stays on 6.0 and ESLint on 9 until `eslint-config-next` supports newer ones.
- `npm run typecheck` runs `next typegen` first, which writes the ignored `next-env.d.ts`.
