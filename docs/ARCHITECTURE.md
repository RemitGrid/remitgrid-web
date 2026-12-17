# Architecture

RemitGrid has three repos.

| Repo | What it holds |
| --- | --- |
| remitgrid-contracts | The `escrow` Soroban contract |
| remitgrid-relay | Watches the receiving anchor's SEP-31 status and calls `release` or `refund` |
| **remitgrid-web** (this repo) | TypeScript SDK, public tracker page and testnet demo |

This repo is what integrators and people see.

| Part | What it does |
| --- | --- |
| `packages/sdk` | Typed client for the escrow (`lock`, `refund`, `get`) and the relay routes; computes `transfer_id` |
| Tracker `/t/<transfer_id>` | Status timeline from the contract events and the relay; shareable receipt |
| Demo page | Locks a testnet transfer with Freighter against the Stellar test anchor |
| `lib/stellar.ts` | The only module that talks to the network |

## Trust boundaries

- Keys stay in the user's wallet; the site never sees them.
- The tracker is read-only and shows only what is on-chain plus the relay's status. No personal data.
