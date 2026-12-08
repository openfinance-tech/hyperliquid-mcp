# Trade Hyperliquid with Claude

> **Short answer:** Claude can't reach Hyperliquid by itself. Add OpenFinance as a custom connector and Claude can read Hyperliquid prices, funding and order books, and place perp, spot and stock-perp orders, take-profits, stop-losses and TWAPs after you confirm. It works in the Claude web, desktop and mobile apps.

**MCP URL:** `https://api.openfinance.tech/agent/mcp` · Streamable HTTP · OAuth or `x-api-key` · by [OpenFinance](https://openfinance.tech), not affiliated with Hyperliquid

## Set up Claude

First create your account at [openfinance.tech](https://openfinance.tech); your wallets are created for you.

<a href="https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=OpenFinance&connectorUrl=https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp"><img alt="Add to Claude" src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" height="32" /></a>

1. Click **Add to Claude**. Claude opens **Add custom connector** with the name `OpenFinance` and the URL filled in.
2. Click **Add**, then **Connect**, and approve the connection on OpenFinance.
3. In a chat, open the tools menu and switch **OpenFinance** on.

No button? On claude.ai open **Customize → Connectors**, click **Add custom connector** and paste `https://api.openfinance.tech/agent/mcp`.

The connector then works in the Claude web, desktop and mobile apps. Custom connectors are available on Claude's paid plans.

## Fund your Hyperliquid account

Hyperliquid trades in **USDC only**, and it only counts once it's inside your Hyperliquid account. Ask *"What's my Hyperliquid balance and deposit address?"*, then fund it from another Hyperliquid account, from your other OpenFinance wallets (your agent bridges the USDC in), or by debit card. USDC sent to your address on Arbitrum isn't deposited until your agent moves it in. [Funding details →](../README.md#fund-your-hyperliquid-account)

## Prompts to try in Claude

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

- Your agent shows a summary of every order, including leverage and the estimated liquidation price, and waits for your go-ahead, such as replying "confirm". Keep Claude's tool-approval prompts on too.
- Funds only move between your own wallets. Sending to anyone else needs your sign-in on openfinance.tech and a code from your authenticator app.
- There are no server-side size or leverage limits, and leveraged positions can be liquidated, so fund only what you're willing to risk. There's no testnet; your agent can build a paper-trading system for you to use first.

## More

- [All 34 Hyperliquid actions](../README.md#what-your-agent-can-do) · [Markets](../README.md#markets-you-can-trade) · [Troubleshooting](../README.md#troubleshooting) · [FAQ](../README.md#faq)
- [Guides for other apps and agents](./README.md)
- For agents: [AGENTS.md](../AGENTS.md)

<sub>Leveraged trading carries a high risk of loss, including liquidation. Nothing here is financial advice. Hyperliquid isn't available in some countries.</sub>
