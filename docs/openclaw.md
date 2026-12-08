# Trade Hyperliquid with OpenClaw

> **Short answer:** OpenClaw connects to OpenFinance as a remote MCP server (Streamable HTTP). Your agent can then read Hyperliquid prices, funding and order books, and place, change and cancel perp, spot and stock-perp orders after you confirm.

**MCP URL:** `https://api.openfinance.tech/agent/mcp` · Streamable HTTP · OAuth or `x-api-key` · by [OpenFinance](https://openfinance.tech), not affiliated with Hyperliquid

## Set up OpenClaw

First create your account at [openfinance.tech](https://openfinance.tech); your wallets are created for you.

```bash
openclaw mcp add openfinance-tech \
  --url https://api.openfinance.tech/agent/mcp \
  --transport streamable-http
openclaw mcp doctor openfinance-tech --probe
```

OpenClaw treats remote servers as SSE unless you set `streamable-http`, so keep that flag. To use an API key, add it as a header in the Control UI's config editor with a `${OPENFINANCE_API_KEY}` reference, or copy [`examples/openclaw/openclaw.json`](../examples/openclaw/openclaw.json) into `~/.openclaw/openclaw.json` (servers sit under `mcp.servers`).

## Fund your Hyperliquid account

Hyperliquid trades in **USDC only**, and it only counts once it's inside your Hyperliquid account. Ask *"What's my Hyperliquid balance and deposit address?"*, then fund it from another Hyperliquid account, from your other OpenFinance wallets (your agent bridges the USDC in), or by debit card. USDC sent to your address on Arbitrum isn't deposited until your agent moves it in. [Funding details →](../README.md#fund-your-hyperliquid-account)

## Prompts to try in OpenClaw

```text
Using OpenFinance, what's BTC's funding rate on Hyperliquid right now, and what's its maximum leverage?
```
```text
List the HIP-3 stock perps with the highest funding, then prepare (don't send) a $20 short on the top one.
```
```text
Go long $50 of ETH at 3x with a stop 4% below entry, then show my open Hyperliquid positions.
```

## Before you trade

- Your agent shows a summary of every order, including leverage and the estimated liquidation price, and waits for your go-ahead, such as replying "confirm". Keep OpenClaw's tool-approval prompts on too.
- Funds only move between your own wallets. Sending to anyone else needs your sign-in on openfinance.tech and a code from your authenticator app.
- There are no server-side size or leverage limits, and leveraged positions can be liquidated, so fund only what you're willing to risk. There's no testnet; your agent can build a paper-trading system for you to use first.

## More

- [All 34 Hyperliquid actions](../README.md#what-your-agent-can-do) · [Markets](../README.md#markets-you-can-trade) · [Troubleshooting](../README.md#troubleshooting) · [FAQ](../README.md#faq)
- [Guides for other apps and agents](./README.md)
- For agents: [AGENTS.md](../AGENTS.md)

<sub>Leveraged trading carries a high risk of loss, including liquidation. Nothing here is financial advice. Hyperliquid isn't available in some countries.</sub>
