# Changelog

Notable changes to these docs and examples. The server itself is hosted at `https://api.openfinance.tech/agent/mcp`; nothing in this repo runs. Dates are UTC.

## 1.0.1 (2026-12-18)

Documents server changes live since 8 Dec 2026.

- `get_market_metas` now answers short rows (`coin`, `markPx`, `funding`, `oi`, `vol24h`, `maxLeverage`), sorted by 24h volume, 20 by default. Ask for one market with `coin`, search with `query`, or more rows with `limit` (0 = all). `kind: "all"` now means `perp`. The example scripts read the new rows; the old ones printed raw JSON.
- `get_account_summary`: `clearinghouseState` is keyed by exchange, with `native` for the main one. Free USDC is `clearinghouseState.native.withdrawable` plus spot USDC.
- `get_batch_portfolio_states` takes up to 5 wallets per call.
- New troubleshooting rows: `503 HYPERLIQUID_BUSY` on a read, and `403 read_only_key`.
- API keys are shown only once, when they're made. A **Read only** key is enough for the example scripts.

## 1.0.0 (2026-12-08)

- First release: README with setup for each AI app, per-app guides in `docs/`, AGENTS.md, llms.txt, example configs and read-only TypeScript and Python scripts.
