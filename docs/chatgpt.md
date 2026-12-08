# Trade Hyperliquid with ChatGPT

> **Short answer:** ChatGPT reaches Hyperliquid through a custom MCP connector. Add OpenFinance once and ChatGPT can read Hyperliquid prices, funding and order books, and place perp, spot and stock-perp orders after you confirm.

**MCP URL:** `https://api.openfinance.tech/agent/mcp` · Streamable HTTP · OAuth or `x-api-key` · by [OpenFinance](https://openfinance.tech), not affiliated with Hyperliquid

## Set up ChatGPT

First create your account at [openfinance.tech](https://openfinance.tech); your wallets are created for you.

<a href="https://chatgpt.com/plugins"><img alt="Open in ChatGPT" src="https://img.shields.io/badge/Open_in_ChatGPT-10A37F?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" height="32" /></a>

1. Click **Open in ChatGPT** (it opens chatgpt.com/plugins), select **+**, then **Add custom MCP server**.
2. Name: `OpenFinance`. Server URL: `https://api.openfinance.tech/agent/mcp`. Authentication: **OAuth**.
3. Select **I understand and want to continue**, then **Create as a plugin**, and sign in to OpenFinance.
4. In a chat, type `@` and pick **OpenFinance**.

If you don't see **Add custom MCP server**, turn on **Developer mode** under **Settings → Security and login**. Workspace admins may need to allow custom MCP servers.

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
