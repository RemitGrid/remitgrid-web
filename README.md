# remitgrid-web

The TypeScript SDK for the RemitGrid escrow, a public tracker page where anyone can look up a transfer by id and share its receipt, and a testnet demo that locks a transfer against the Stellar test anchor.

## Status

Early-stage. Not audited. Nothing is live: there is a placeholder home page, and the SDK, tracker and demo are milestone M3. See [remitgrid-contracts](https://github.com/RemitGrid/remitgrid-contracts) for the escrow and [remitgrid-relay](https://github.com/RemitGrid/remitgrid-relay) for the status watcher.

## Quick start

Needs Node.js 24 or later.

```bash
git clone https://github.com/RemitGrid/remitgrid-web.git
cd remitgrid-web
npm ci
npm run dev
```

Then open http://localhost:3000. To use another testnet RPC endpoint, copy `.env.example` to `.env.local` and edit it.

## Licence

Apache-2.0. See [LICENSE](LICENSE).
