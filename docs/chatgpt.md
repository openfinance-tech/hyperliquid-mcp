# Trade Hyperliquid with ChatGPT

> **Short answer:** ChatGPT reaches Hyperliquid through a custom MCP connector. Add OpenFinance once and ChatGPT can read Hyperliquid prices, funding and order books, and place perp, spot and stock-perp orders after you confirm.

**MCP URL:** `https://api.openfinance.tech/agent/mcp` · Streamable HTTP · OAuth or `x-api-key` · by [OpenFinance](https://openfinance.tech), not affiliated with Hyperliquid

## Set up ChatGPT

First create your account at [openfinance.tech](https://openfinance.tech); your wallets are created for you.

1. Open **Settings → Apps & Connectors**. If you don't see **Create**, turn on **Developer mode** under **Advanced settings**.
2. Click **Create**. Name: `OpenFinance`. URL: `https://api.openfinance.tech/agent/mcp`. Authentication: **OAuth**.
3. Sign in to OpenFinance and approve. In a new chat, pick **OpenFinance** from the tools menu.

Custom connectors need a ChatGPT plan that supports them (Plus, Pro, Business, Enterprise or Edu).

## Fund your Hyperliquid account

Hyperliquid trades in **USDC only**, and it only counts once it's inside your Hyperliquid account. Ask *"What's my Hyperliquid balance and deposit address?"*, then fund it from another Hyperliquid account, from your other OpenFinance wallets (your agent bridges the USDC in), or by debit card. USDC sent to your address on Arbitrum isn't deposited until your agent moves it in. [Funding details →](../README.md#fund-your-hyperliquid-account)

## Prompts to try in ChatGPT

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

- Your agent shows a summary of every order, including leverage and the estimated liquidation price, and waits for your go-ahead, such as replying "confirm". Keep ChatGPT's tool-approval prompts on too.
- Funds only move between your own wallets. Sending to anyone else needs your sign-in on openfinance.tech and a code from your authenticator app.
- There are no server-side size or leverage limits, and leveraged positions can be liquidated, so fund only what you're willing to risk. There's no testnet; your agent can build a paper-trading system for you to use first.

## More

- [All 34 Hyperliquid actions](../README.md#what-your-agent-can-do) · [Markets](../README.md#markets-you-can-trade) · [Troubleshooting](../README.md#troubleshooting) · [FAQ](../README.md#faq)
- [Guides for other apps and agents](./README.md)
- For agents: [AGENTS.md](../AGENTS.md)

<sub>Leveraged trading carries a high risk of loss, including liquidation. Nothing here is financial advice. Hyperliquid isn't available in some countries.</sub>
