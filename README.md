<div align="center">

<a href="https://openfinance.tech/agents/hyperliquid-mcp-server"><img src="./assets/banner.jpg" alt="Hyperliquid for AI Agents: research and trade Hyperliquid perps, spot, stock perps and outcome markets from Claude, ChatGPT, Cursor or any MCP client, with one hosted URL and no private key in your config." width="100%" /></a>

# Hyperliquid MCP Server for AI Agents

**Ask ChatGPT, Claude or any AI assistant to check prices and place Hyperliquid trades for you, in plain English.**<br />
No coding, nothing to download. You add one web address to your AI app, sign in, and start asking.

<sub>Built by OpenFinance. Independent; not affiliated with or endorsed by Hyperliquid.</sub>

[![MCP](https://img.shields.io/badge/MCP-Streamable_HTTP-6d4aff?style=for-the-badge)](#quick-start)
[![Auth](https://img.shields.io/badge/Auth-OAuth_%7C_API_key-2e5cff?style=for-the-badge)](#quick-start)
[![Hyperliquid](https://img.shields.io/badge/Hyperliquid-34_actions-0f766e?style=for-the-badge)](#what-your-agent-can-do)
[![Settles in USDC on Hyperliquid](https://img.shields.io/badge/Settles_in-USDC_on_Hyperliquid-14b8a6?style=for-the-badge)](#fund-your-hyperliquid-account)
[![License MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](./LICENSE)

<sub>WORKS WITH</sub><br />
<img alt="Claude" src="https://img.shields.io/badge/Claude-D97757?style=flat-square&logo=claude&logoColor=white" />
<img alt="ChatGPT" src="https://img.shields.io/badge/ChatGPT-10A37F?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" />
<img alt="Cursor" src="https://img.shields.io/badge/Cursor-374151?style=flat-square&logo=cursor&logoColor=white" />
<img alt="GitHub Copilot" src="https://img.shields.io/badge/Copilot-8957E5?style=flat-square&logo=githubcopilot&logoColor=white" />
<img alt="Codex" src="https://img.shields.io/badge/Codex-412991?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" />
<img alt="Gemini CLI" src="https://img.shields.io/badge/Gemini_CLI-4285F4?style=flat-square&logo=googlegemini&logoColor=white" />
<img alt="Windsurf" src="https://img.shields.io/badge/Windsurf-0B9E8F?style=flat-square&logo=windsurf&logoColor=white" />
<img alt="Grok" src="https://img.shields.io/badge/Grok-000000?style=flat-square&logo=x&logoColor=white" />
<img alt="Meta Muse" src="https://img.shields.io/badge/Meta_Muse-0866FF?style=flat-square&logo=meta&logoColor=white" />
<img alt="OpenClaw" src="https://img.shields.io/badge/OpenClaw_%F0%9F%A6%9E-E5484D?style=flat-square" />
<img alt="Hermes Agent" src="https://img.shields.io/badge/Hermes_Agent-F59E0B?style=flat-square" />
<img alt="Any MCP client" src="https://img.shields.io/badge/Any_MCP_client-6d4aff?style=flat-square" />

**[New here? Start here](#new-here)** · **[Quick start](#quick-start)** · **[Why OpenFinance](#why-openfinance)** · **[Fund](#fund-your-hyperliquid-account)** · **[Markets](#markets-you-can-trade)** · **[Tools](#what-your-agent-can-do)** · **[Build](#what-you-can-build)** · **[Safety](#safety)** · **[FAQ](#faq)** · **[For AI agents](#for-ai-agents)**

</div>

<a name="new-here"></a>

## 👋 New here? Start here

### What is this?

It lets your **AI assistant trade on Hyperliquid for you**, whenever you ask.

**Hyperliquid** is a perpetual futures exchange, often called a perp exchange. On it you can trade crypto like Bitcoin and Ethereum, US stocks like Nvidia and Tesla, gold and other commodities, and currencies. You go **long** if you think a price will rise, or **short** if you think it will fall, with or without leverage.

**OpenFinance** connects your AI app (ChatGPT, Claude, Grok and others) to Hyperliquid, so you can do all of that by chatting. No coding, nothing to install.

<br />

<table>
  <tr>
    <td width="33%" valign="top" align="center">
      <h3>💬</h3>
      <b>You ask</b><br /><br />
      <i>"Go long $20 on Ethereum"</i>
    </td>
    <td width="33%" valign="top" align="center">
      <h3>👀</h3>
      <b>It shows you the order</b><br /><br />
      Market, size, leverage and fees, before anything happens
    </td>
    <td width="33%" valign="top" align="center">
      <h3>✅</h3>
      <b>You confirm</b><br /><br />
      Reply <code>confirm</code> to place it, or say no
    </td>
  </tr>
</table>

<br />

<details>
<summary><b>📖 Five words you'll see on this page</b></summary>
<br />

| Word | What it means |
|---|---|
| **Perp** (perpetual future) | A contract that follows the price of something, like Bitcoin or Tesla, with no expiry date. Go long to gain if the price rises, or short to gain if it falls. You don't own the coin or share itself. |
| **Leverage** | Trading bigger than the money you put in. At 3x, $50 controls a $150 position, so gains **and losses** are 3 times bigger. |
| **Liquidation** | If a leveraged trade moves too far against you, the exchange closes it and you lose the money you put into it. |
| **USDC** | A digital dollar: one USDC is worth one US dollar. Hyperliquid uses USDC for everything. |
| **MCP** | The plug that lets an AI app use another service. The "MCP URL" below is the address you paste into your AI app. |

</details>

<br />

### How do I use it?

<sub>No coding. About 5 minutes.</sub>

#### 1️⃣ Make an account

Go to [openfinance.tech](https://openfinance.tech) and sign in with your email. Your wallet is created for you.

#### 2️⃣ Add money

In the OpenFinance app, buy USDC with a debit card, or move in crypto you already have. Then ask your AI: *"Move $50 into Hyperliquid."*

#### 3️⃣ Connect your AI app

Click your app's button below, paste this address if it asks, and sign in with OpenFinance.

```text
https://api.openfinance.tech/agent/mcp
```

<p>
  <a href="https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=OpenFinance&connectorUrl=https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp"><img alt="Add to Claude" src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" height="32" /></a>
  &nbsp;
  <a href="https://chatgpt.com/plugins"><img alt="Open in ChatGPT" src="https://img.shields.io/badge/Open_in_ChatGPT-10A37F?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" height="32" /></a>
  &nbsp;
  <a href="https://grok.com/connectors"><img alt="Open in Grok" src="https://img.shields.io/badge/Open_in_Grok-000000?style=for-the-badge&logo=x&logoColor=white" height="32" /></a>
  &nbsp;
  <a href="https://cursor.com/en/install-mcp?name=openfinance-tech&config=eyJ1cmwiOiJodHRwczovL2FwaS5vcGVuZmluYW5jZS50ZWNoL2FnZW50L21jcCJ9"><img alt="Add to Cursor" src="https://cursor.com/deeplink/mcp-install-dark.svg" height="32" /></a>
  &nbsp;
  <a href="https://insiders.vscode.dev/redirect/mcp/install?name=openfinance-tech&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp%22%7D"><img alt="Install in VS Code" src="https://img.shields.io/badge/Install_in_VS_Code-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" height="32" /></a>
</p>

<sub>[Step-by-step for each app →](#quick-start)</sub>

#### 4️⃣ Ask a question

Try *"Using OpenFinance, what's Bitcoin's price on Hyperliquid?"* Questions are free and never move your money.

#### 5️⃣ Trade when you're ready

Say what you want in plain words. Your AI shows you the order first, and nothing happens until you reply **"confirm"**.

<br />

### What can I ask?

| You type | What happens |
|---|---|
| *"What's the price of Bitcoin, Ethereum and Nvidia on Hyperliquid?"* | Live prices, nothing else |
| *"How much money do I have on Hyperliquid, and what's open?"* | Your balance and your open trades |
| *"Go long $20 on Ethereum with no leverage. Show me the order first."* | A summary of the order, waiting for your "confirm" |
| *"Close my Ethereum trade."* | A summary of the closing order, waiting for your "confirm" |

<br />

### Is it safe?

| | |
|:---:|---|
| ✋ | **Nothing happens without you.** Your AI shows every order and waits for you to reply "confirm". |
| 🔒 | **Your AI can't send your money to anyone else.** It can only move money between your own wallets. |
| 📉 | **Trading can lose money**, and leverage makes losses bigger. Start small, like $20, with no leverage, until you're comfortable. |
| 🧪 | **Want to practise first?** Ask your AI to *"paper trade"*: it tracks pretend trades on live prices without spending anything ([how](#paper-trading)). |

> [!NOTE]
> **Using ChatGPT?** Adding your own connector needs a paid plan (Plus or higher). **Claude** needs a paid plan too. Hyperliquid isn't available in some countries, and OpenFinance doesn't get around that.

<br />

<sub>The rest of this page goes deeper: setup for each app, how funding works, every market and action, and answers for builders and AI agents.</sub>

---

## ⚡ Already use AI tools? Get Hyperliquid in one step

**Option 1: install the skills** (Claude Code, Cursor, Codex and most coding agents)

```bash
npx skills add openfinance-tech/skills -y
```

**Option 2: add the MCP server** to any AI app or agent (Claude, ChatGPT, Grok, Meta Muse, OpenClaw, Hermes, Cursor…)

```text
https://api.openfinance.tech/agent/mcp
```

<p>
  <a href="https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=OpenFinance&connectorUrl=https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp"><img alt="Add to Claude" src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" height="32" /></a>
  &nbsp;
  <a href="https://chatgpt.com/plugins"><img alt="Open in ChatGPT" src="https://img.shields.io/badge/Open_in_ChatGPT-10A37F?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" height="32" /></a>
  &nbsp;
  <a href="https://grok.com/connectors"><img alt="Open in Grok" src="https://img.shields.io/badge/Open_in_Grok-000000?style=for-the-badge&logo=x&logoColor=white" height="32" /></a>
  &nbsp;
  <a href="https://cursor.com/en/install-mcp?name=openfinance-tech&config=eyJ1cmwiOiJodHRwczovL2FwaS5vcGVuZmluYW5jZS50ZWNoL2FnZW50L21jcCJ9"><img alt="Add to Cursor" src="https://cursor.com/deeplink/mcp-install-dark.svg" height="32" /></a>
  &nbsp;
  <a href="https://insiders.vscode.dev/redirect/mcp/install?name=openfinance-tech&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp%22%7D"><img alt="Install in VS Code" src="https://img.shields.io/badge/Install_in_VS_Code-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" height="32" /></a>
</p>

Claude, Cursor and VS Code fill in the server for you. ChatGPT and Grok can't yet, so their buttons open the right page and you paste the address above.

Sign in with OpenFinance when asked, then ask: *"What's BTC's funding rate on Hyperliquid right now?"* That's it. [Step-by-step for each app →](#quick-start)

> [!IMPORTANT]
> This server places real Hyperliquid orders with real money, including leveraged perps that can be liquidated. Your agent shows you a summary and waits for your go-ahead before every order. Hyperliquid isn't available in some countries; OpenFinance doesn't get around that.

### At a glance

| | |
|---|---|
| **MCP URL** | `https://api.openfinance.tech/agent/mcp` |
| **Transport** | Streamable HTTP (hosted, nothing to install) |
| **Sign-in** | OAuth 2.1, or the header `x-api-key: open_...` |
| **Tool** | `hyperliquid`, with an `action` parameter (34 actions) |
| **Markets** | Every Hyperliquid perp, HIP-3 stock, index, commodity, FX and pre-IPO perps, spot pairs, HIP-4 outcome markets |
| **Money** | USDC in your Hyperliquid account, one balance for spot and perps |
| **Fee** | 0.025% (2.5 basis points) per trade, on top of Hyperliquid's own fees |
| **Works in** | Claude (web, desktop, mobile), ChatGPT, Grok, Meta Muse, OpenClaw, Hermes Agent, Cursor, VS Code, Codex, Gemini CLI, Windsurf and any MCP client |

---

<a name="why-openfinance"></a>

## ✨ Why OpenFinance

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>🔐 We handle the wallet</h3>
      Sign in and trade. No private key or agent-wallet key in a config file, no wallet registration, no asset-index maths.
    </td>
    <td width="33%" valign="top">
      <h3>📱 Works everywhere</h3>
      One hosted URL for Claude on web, desktop and mobile, ChatGPT, Grok, Meta Muse, agents like OpenClaw and Hermes, and any MCP client.
    </td>
    <td width="33%" valign="top">
      <h3>💸 Fund from anywhere</h3>
      Move USDC from your wallets on 40+ chains or Solana straight into Hyperliquid, or pay by debit card.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <h3>📈 Stocks, gold and FX too</h3>
      Every HIP-3 market by category: stocks, indices, commodities, FX and pre-IPO perps, next to every crypto perp.
    </td>
    <td width="33%" valign="top">
      <h3>🎛️ Pro order types</h3>
      Limit, post-only, IOC, take-profit and stop-loss, TWAP, leverage and isolated margin, from a plain sentence.
    </td>
    <td width="33%" valign="top">
      <h3>🔎 Research any trader</h3>
      Any wallet's positions, fills and funding, or a whole watchlist in one call. Live books, candles and funding.
    </td>
  </tr>
</table>

### OpenFinance vs a typical local Hyperliquid MCP server

| | Typical open-source local server | **OpenFinance** |
|---|:---:|:---:|
| Nothing to run on your computer | ❌ A local process (for example `uvx` with Python) | ✅ One URL |
| No private key in your config | ❌ `HYPERLIQUID_PRIVATE_KEY` in a config or `.env` file | ✅ OAuth or a revocable API key |
| Wallet setup done for you | ❌ Register and fund the wallet on Hyperliquid yourself | ✅ Automatic |
| Works in Claude mobile, claude.ai and ChatGPT | ❌ Local apps only | ✅ |
| Fund by card or from other chains | ❌ Bridge USDC yourself | ✅ |
| HIP-3 stock, commodity and FX perps by category | ➖ Some servers | ✅ |
| Hyperliquid API changes handled for you | ❌ Wait for the maintainer to ship an update | ✅ On the server |
| A leaked key can't send your funds to someone else | ➖ Only if you use a Hyperliquid agent (API) wallet, not your main key | ✅ It can still trade ([see FAQ](#faq)) |
| Any wallet's positions, and a watchlist in one call | ➖ Mostly your own account | ✅ |
| Polymarket, memecoins and onchain stocks in the same account | ❌ | ✅ |

> [!NOTE]
> **Where others are ahead.** A local open-source server keeps your key on your own machine, you can read its code, and some support Hyperliquid's testnet. Read-only research servers such as Bitquery and Ironflow have deeper indexed history (liquidations, leaderboards). OpenFinance is hosted and closed source, signs on its servers, and has one key per account with no read-only scope yet. It has no testnet, doesn't enforce trade-size or leverage limits on the server, and charges 0.025% per trade on top of Hyperliquid's fees. Your agent can build a paper-trading system for you (see [Paper trading](#paper-trading)).
>
> <sub>"Typical open-source local server" is based on the READMEs of the most-starred open-source Hyperliquid MCP servers on GitHub, checked in December 2026.</sub>

### 🧭 How it works

```mermaid
flowchart LR
    A["🤖 Your AI app<br/>Claude · ChatGPT · Cursor"] -- "MCP over HTTPS<br/>OAuth or API key" --> B["⚙️ OpenFinance<br/>sign-in · wallets · signing"]
    B -- "orders, prices, positions" --> C["📈 Hyperliquid L1<br/>perps · spot · HIP-3 · HIP-4"]
    D["💳 Card · 🔗 40+ chains · ◎ Solana"] -- "fund in USDC" --> B
    classDef ai fill:#2e5cff,stroke:#6d4aff,color:#ffffff
    classDef of fill:#6d4aff,stroke:#a78bfa,color:#ffffff
    classDef hl fill:#0f766e,stroke:#2dd4bf,color:#ffffff
    classDef fund fill:#10b981,stroke:#34d399,color:#ffffff
    class A ai
    class B of
    class C hl
    class D fund
```

---

<a name="quick-start"></a>

## 🚀 Quick start

**1. Create your account.** Sign in at [openfinance.tech](https://openfinance.tech). Your wallets are created for you.

**2. Add the server to your AI app or agent.** Pick yours below; each has a [full guide](./docs/).

### 🟠 Trade Hyperliquid with Claude (web, desktop and mobile)

<a href="https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=OpenFinance&connectorUrl=https%3A%2F%2Fapi.openfinance.tech%2Fagent%2Fmcp"><img alt="Add to Claude" src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" height="32" /></a>

1. Click **Add to Claude**. Claude opens **Add custom connector** with the name `OpenFinance` and the URL filled in.
2. Click **Add**, then **Connect**, and approve the connection on OpenFinance.
3. In a chat, open the tools menu and switch **OpenFinance** on.

No button? On claude.ai open **Customize → Connectors**, click **Add custom connector** and paste `https://api.openfinance.tech/agent/mcp`.

The connector then works in the Claude web, desktop and mobile apps. Custom connectors are available on Claude's paid plans.

[Full Claude guide →](./docs/claude.md)

### 🟢 Trade Hyperliquid with ChatGPT

<a href="https://chatgpt.com/plugins"><img alt="Open in ChatGPT" src="https://img.shields.io/badge/Open_in_ChatGPT-10A37F?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yMi4yODIgOS44MjFhNiA2IDAgMCAwLS41MTYtNC45MWE2LjA1IDYuMDUgMCAwIDAtNi41MS0yLjlBNi4wNjUgNi4wNjUgMCAwIDAgNC45ODEgNC4xOGE2IDYgMCAwIDAtMy45OTggMi45YTYuMDUgNi4wNSAwIDAgMCAuNzQzIDcuMDk3YTUuOTggNS45OCAwIDAgMCAuNTEgNC45MTFhNi4wNSA2LjA1IDAgMCAwIDYuNTE1IDIuOUE2IDYgMCAwIDAgMTMuMjYgMjRhNi4wNiA2LjA2IDAgMCAwIDUuNzcyLTQuMjA2YTYgNiAwIDAgMCAzLjk5Ny0yLjlhNi4wNiA2LjA2IDAgMCAwLS43NDctNy4wNzNNMTMuMjYgMjIuNDNhNC40OCA0LjQ4IDAgMCAxLTIuODc2LTEuMDRsLjE0MS0uMDgxbDQuNzc5LTIuNzU4YS44LjggMCAwIDAgLjM5Mi0uNjgxdi02LjczN2wyLjAyIDEuMTY4YS4wNy4wNyAwIDAgMSAuMDM4LjA1MnY1LjU4M2E0LjUwNCA0LjUwNCAwIDAgMS00LjQ5NCA0LjQ5NE0zLjYgMTguMzA0YTQuNDcgNC40NyAwIDAgMS0uNTM1LTMuMDE0bC4xNDIuMDg1bDQuNzgzIDIuNzU5YS43Ny43NyAwIDAgMCAuNzggMGw1Ljg0My0zLjM2OXYyLjMzMmEuMDguMDggMCAwIDEtLjAzMy4wNjJMOS43NCAxOS45NWE0LjUgNC41IDAgMCAxLTYuMTQtMS42NDZNMi4zNCA3Ljg5NmE0LjUgNC41IDAgMCAxIDIuMzY2LTEuOTczVjExLjZhLjc3Ljc3IDAgMCAwIC4zODguNjc3bDUuODE1IDMuMzU0bC0yLjAyIDEuMTY4YS4wOC4wOCAwIDAgMS0uMDcxIDBsLTQuODMtMi43ODZBNC41MDQgNC41MDQgMCAwIDEgMi4zNCA3Ljg3MnptMTYuNTk3IDMuODU1bC01LjgzMy0zLjM4N0wxNS4xMTkgNy4yYS4wOC4wOCAwIDAgMSAuMDcxIDBsNC44MyAyLjc5MWE0LjQ5NCA0LjQ5NCAwIDAgMS0uNjc2IDguMTA1di01LjY3OGEuNzkuNzkgMCAwIDAtLjQwNy0uNjY3bTIuMDEtMy4wMjNsLS4xNDEtLjA4NWwtNC43NzQtMi43ODJhLjc4Ljc4IDAgMCAwLS43ODUgMEw5LjQwOSA5LjIzVjYuODk3YS4wNy4wNyAwIDAgMSAuMDI4LS4wNjFsNC44My0yLjc4N2E0LjUgNC41IDAgMCAxIDYuNjggNC42NnptLTEyLjY0IDQuMTM1bC0yLjAyLTEuMTY0YS4wOC4wOCAwIDAgMS0uMDM4LS4wNTdWNi4wNzVhNC41IDQuNSAwIDAgMSA3LjM3NS0zLjQ1M2wtLjE0Mi4wOEw4LjcwNCA1LjQ2YS44LjggMCAwIDAtLjM5My42ODF6bTEuMDk3LTIuMzY1bDIuNjAyLTEuNWwyLjYwNyAxLjV2Mi45OTlsLTIuNTk3IDEuNWwtMi42MDctMS41WiIvPjwvc3ZnPg==" height="32" /></a>

1. Click **Open in ChatGPT** (it opens chatgpt.com/plugins), select **+**, then **Add custom MCP server**.
2. Name: `OpenFinance`. Server URL: `https://api.openfinance.tech/agent/mcp`. Authentication: **OAuth**.
3. Select **I understand and want to continue**, then **Create as a plugin**, and sign in to OpenFinance.
4. In a chat, type `@` and pick **OpenFinance**.

If you don't see **Add custom MCP server**, turn on **Developer mode** under **Settings → Security and login**. Workspace admins may need to allow custom MCP servers.

[Full ChatGPT guide →](./docs/chatgpt.md)

### ⌨️ Trade Hyperliquid with Claude Code

```bash
claude mcp add --transport http openfinance-tech https://api.openfinance.tech/agent/mcp
```

Run `/mcp`, choose **openfinance-tech** and select **Authenticate**. For an API key instead, use [`examples/claude-code/.mcp.json`](./examples/claude-code/.mcp.json).

[Full Claude Code guide →](./docs/claude-code.md)

### ⚫ Trade Hyperliquid with Cursor

<a href="https://cursor.com/en/install-mcp?name=openfinance-tech&config=eyJ1cmwiOiJodHRwczovL2FwaS5vcGVuZmluYW5jZS50ZWNoL2FnZW50L21jcCJ9"><img alt="Add to Cursor" src="https://cursor.com/deeplink/mcp-install-dark.svg" height="32" /></a>

Or copy [`examples/cursor/mcp.json`](./examples/cursor/mcp.json) to `~/.cursor/mcp.json`. Cursor shows **Needs login**; click it to sign in.

[Full Cursor guide →](./docs/cursor.md)

### ✖️ Trade Hyperliquid with Grok (grok.com and Grok CLI)

<a href="https://grok.com/connectors"><img alt="Open in Grok" src="https://img.shields.io/badge/Open_in_Grok-000000?style=for-the-badge&logo=x&logoColor=white" height="32" /></a>

1. Click **Open in Grok** (it opens grok.com/connectors), click **New Connector**, then **Custom**.
2. Name it `OpenFinance`, paste `https://api.openfinance.tech/agent/mcp` and complete the sign-in.
3. Test it: *"List the OpenFinance tools. Do not place any orders."*

On Grok Business, an admin adds it first in console.x.ai. With the Grok CLI:

```bash
grok mcp add --transport http openfinance-tech https://api.openfinance.tech/agent/mcp \
  --header "x-api-key: ${OPENFINANCE_API_KEY}"
```

[Full Grok guide →](./docs/grok.md)

### 🔵 Trade Hyperliquid with Meta Muse

1. In Muse (app, web or WhatsApp), start a new chat.
2. Add a custom connector named `OpenFinance` for `https://api.openfinance.tech/agent/mcp` (remote streamable HTTP), or install the skill file `https://openfinance.tech/skill.md`.
3. Sign in with OAuth, or put your API key in Muse's Secure Credentials Store, never in the chat.
4. Say *"list the OpenFinance tools"* to test, then *"save this connector as a skill"*.

Meta doesn't review custom connectors you add yourself, and they still work.

[Full Meta Muse guide →](./docs/muse.md)

### 🦞 Trade Hyperliquid with OpenClaw

```bash
openclaw mcp add openfinance-tech \
  --url https://api.openfinance.tech/agent/mcp \
  --transport streamable-http
openclaw mcp doctor openfinance-tech --probe
```

OpenClaw treats remote servers as SSE unless you set `streamable-http`, so keep that flag. To use an API key, add it as a header in the Control UI's config editor with a `${OPENFINANCE_API_KEY}` reference, or copy [`examples/openclaw/openclaw.json`](./examples/openclaw/openclaw.json) into `~/.openclaw/openclaw.json` (servers sit under `mcp.servers`).

[Full OpenClaw guide →](./docs/openclaw.md)

### 🪽 Trade Hyperliquid with Hermes Agent

```bash
hermes mcp add openfinance-tech --url https://api.openfinance.tech/agent/mcp
```

Or add it to `~/.hermes/config.yaml` ([`examples/hermes/config.yaml`](./examples/hermes/config.yaml)), then run `/reload-mcp` or restart the agent.

[Full Hermes Agent guide →](./docs/hermes-agent.md)

### 🧠 Trade Hyperliquid with Codex

```bash
codex mcp add openfinance-tech --url https://api.openfinance.tech/agent/mcp
```

If Codex asks you to sign in, run `codex mcp login openfinance-tech`. For an API key, use [`examples/codex/config.toml`](./examples/codex/config.toml). Run `/mcp` in Codex to check the server is connected.

[Full Codex guide →](./docs/codex.md)

### 🔷 VS Code, Claude Desktop with a key, and other MCP clients

Ready-to-copy configs are in [`examples/`](./examples). Every client, with OAuth and API-key options, is in the [OpenFinance MCP setup guide](https://github.com/openfinance-tech/mcp#install-in-your-ai-client).

**3. Ask.**

```text
Using OpenFinance, what's BTC's funding rate on Hyperliquid right now,
and how has it moved over the last day?
```

---

<a name="fund-your-hyperliquid-account"></a>

## 💰 Fund your Hyperliquid account

Hyperliquid is its own chain, and it trades in **USDC only**. Your OpenFinance address is the same on every EVM chain and on Hyperliquid, but USDC only counts once it's inside your Hyperliquid account. First ask your agent: *"What's my Hyperliquid balance and deposit address?"*

| | Way | How |
|:---:|---|---|
| ⚡ | **From another Hyperliquid account** | Send USDC on Hyperliquid to your OpenFinance address. It arrives instantly. |
| 🔗 | **From your other wallets** | Ask your agent to move USDC from any of your OpenFinance wallets, on 40+ chains or Solana. It bridges the funds into Hyperliquid for you. |
| 💳 | **Debit card or bank** | Buy USDC by card or bank transfer (ask your agent for a checkout link, or use the OpenFinance app). It lands in your OpenFinance wallet; then ask your agent to move it into Hyperliquid. UPI works in India. |

> [!WARNING]
> Sending USDC to your address **on Arbitrum** (or any other chain) does **not** deposit it into Hyperliquid by itself. It stays in your wallet on that chain until your agent moves it in. Hyperliquid accepts **USDC only**, not USDT or USDC.e. Never send funds to a Hyperliquid bridge contract directly.

> [!TIP]
> Your spot and perp balances share **one USDC pool** (Hyperliquid's unified account). Your agent switches it on once, the first time you trade. To cash out, ask it to withdraw: `withdraw_to_arbitrum` sends USDC to your own address on Arbitrum, for a flat $1, in about 5 minutes.

---

<a name="markets-you-can-trade"></a>

## 🗺️ Markets you can trade

<sub>Read from the live server on 8 December 2026. Hyperliquid adds and delists markets often, so ask your agent for today's list.</sub>

| Market | What's there | Example names your agent uses |
|---|---|---|
| **Crypto perps** | About 180 markets on Hyperliquid's main exchange | `BTC`, `ETH`, `SOL`, `HYPE` |
| **HIP-3 stock perps** | About 160 US stocks and ETFs | `xyz:NVDA`, `xyz:TSLA` |
| **HIP-3 indices, commodities and FX** | About 27 indices, 24 commodities and 6 currency pairs | `xyz:XYZ100`, `xyz:GOLD`, `xyz:EUR` |
| **HIP-3 pre-IPO** | A handful of private companies | `vntl:SPACEX` |
| **Spot** | Every Hyperliquid spot pair | `PURR/USDC`, `@107` |
| **HIP-4 outcome markets** | Yes/No price bets and one-of-many price buckets | `#<outcome code>` |

**Maximum leverage** depends on the market, and Hyperliquid lowers it as a position grows. On 8 December 2026: BTC 40x, ETH 25x, SOL 20x, HYPE 10x, `xyz:TSLA` 20x, `xyz:NVDA` 10x. Ask your agent for any market's current cap before you size a trade.

---

<a name="what-your-agent-can-do"></a>

## 🛠️ What your agent can do

Everything sits behind one MCP tool, `hyperliquid`, with an `action` parameter. Actions marked ✍️ change state, and your agent confirms them with you first.

| | Group | Actions | What for |
|:---:|---|---|---|
| 📊 | **Market data** | `get_all_mids`, `get_market_metas`, `get_perp_categories`, `get_l2_book`, `get_candle_snapshot`, `get_token_details`, `get_all_dexs_asset_ctxs`, `set_all_dexs_asset_ctxs_subscription`, `get_ws_status` | Prices, funding, open interest, 24h volume, order books, candles from 1m to 1M, and HIP-3 markets by category |
| 👛 | **Your account** | `get_account_summary`, `get_deposit_address`, `get_user_abstraction`, ✍️ `set_user_abstraction`, `get_rate_limit` | Positions on every exchange plus spot balances in one call, your equity curve, and the unified-account switch |
| 🔎 | **Any wallet** | `get_batch_portfolio_states` (and the `address` option on every account read) | Another trader's positions, orders, fills and funding, or a whole watchlist at once |
| 🎯 | **Orders** | ✍️ `place_order`, ✍️ `modify_order`, ✍️ `cancel_order`, `get_open_orders`, `get_historical_orders`, `get_order_status` | Limit, post-only, IOC and market-style orders; take-profit and stop-loss; change or cancel resting orders |
| ⏱️ | **TWAP** | ✍️ `place_twap_order`, ✍️ `terminate_twap_order`, `get_twap_fills` | Split a large order over minutes, then watch each slice |
| 🧾 | **Fills and funding** | `get_user_fills`, `get_user_funding_history` | Trade history and funding paid or received |
| 🎚️ | **Leverage** | ✍️ `update_leverage`, ✍️ `update_isolated_margin` | Set leverage, cross or isolated margin; add or remove isolated margin |
| 🏦 | **Withdraw** | ✍️ `withdraw_to_arbitrum` | USDC to your own address on Arbitrum ($1 flat, about 5 minutes) |
| 🎲 | **Outcomes (HIP-4)** | `get_outcome_meta`, ✍️ `split_outcome`, ✍️ `merge_outcome`, ✍️ `merge_question`, ✍️ `negate_outcome` | Yes/No and price-bucket markets; split USDC into Yes and No shares and merge them back |

<details>
<summary><b>📐 Order parameters</b></summary>

Orders use Hyperliquid's own short field names. Your agent fills them in; this is for builders and for reading what it sends.

| Action | Parameters |
|---|---|
| `place_order` | `orders`: a list of `{ coin, b, p, s, r, t }`: `coin` the market name (`"BTC"`, `"xyz:NVDA"`, `"PURR/USDC"`), `b` true to buy, `p` price as a string, `s` size in the asset as a string, `r` reduce-only, `t` the order type. Optional `grouping`: `na`, `normalTpsl` (attach TP/SL to this order) or `positionTpsl` (attach to the open position) |
| Order type `t` | `{ "limit": { "tif": "Gtc" } }` resting, `"Ioc"` fill now or cancel, `"Alo"` post-only, `"FrontendMarket"` market-style. Or `{ "trigger": { "isMarket": true, "triggerPx": "…", "tpsl": "tp" or "sl" } }` |
| `place_twap_order` | `coin`, `b`, `s` total size, `m` minutes, optional `r` reduce-only and `t` randomise timing |
| `update_leverage` | `coin`, `leverage` (whole number), `isCross` (required: true for cross, false for isolated) |
| `update_isolated_margin` | `coin`, `amount` in USD (negative removes), `isBuy` (true for a long position) |
| `cancel_order` | `cancels`: a list of `{ coin, o }` with the order id |

The server looks up each market's asset id and size decimals from `coin`, so your agent never has to count asset indexes.

</details>

The same account also trades Polymarket, onchain swaps and memecoins, and onchain stocks and forex. See the [full tool reference](https://github.com/openfinance-tech/mcp#tool-reference).

---

<a name="a-sample-session"></a>

## 💬 A sample session

<sub>An example of how a conversation goes. Real prices, funding and balances will differ.</sub>

> 🧑 **You:** Using OpenFinance, what's BTC's funding on Hyperliquid, and how much can I lever up?
>
> 🤖 **Agent:** *(reads the market context and the perp list)* Here's BTC's mark price, its hourly funding rate and open interest, and its maximum leverage today.
>
> 🧑 **You:** Go long with $50 at 3x, with a stop 4% below my entry.
>
> 🤖 **Agent:** Here's the order before I place it: **LONG BTC perp**, **3x cross**, **$50 margin, about $150 notional**, filled now at the best price, with a **stop-loss** 4% below the fill. Estimated liquidation price is shown below. OpenFinance's fee is 0.025% on top of Hyperliquid's. Reply **"confirm"** to place it.
>
> 🧑 **You:** confirm
>
> 🤖 **Agent:** ✅ Filled. Here's your entry price, size and the stop that's now resting. Want me to show your open positions?

<br />

**More prompts to try**

| Prompt | What your agent does |
|---|---|
| *"List the HIP-3 stock perps with the highest funding right now, then prepare (don't send) a $20 short on the top one."* | Ranks stock perps by funding and drafts an order without placing it |
| *"Show my Hyperliquid positions, liquidation prices and funding paid this week."* | Reads your account across every exchange |
| *"Close half my SOL position, then buy $100 of HYPE over 30 minutes with a TWAP."* | Two orders, each shown to you before it runs |
| *"Watch these three wallets and tell me what changed in their positions since yesterday."* | Reads other traders' public positions |

---

<a name="paper-trading"></a>

## 🧪 Paper trading

> [!TIP]
> OpenFinance has no testnet or built-in paper-trading switch, but your agent can build a paper-trading system for you, and you can use that before trading live. Read-only actions don't move money, so it can track a paper portfolio on live prices safely. Ask Claude, ChatGPT or Codex:

```text
Build me a paper-trading system for Hyperliquid perps. Use live prices
and funding from OpenFinance, keep a ledger of every trade I'd place
with entry, size, leverage, funding and P&L, and don't place any real
order until I say "go live".
```

---

<a name="safety"></a>

## 🛡️ What your agent can and can't do with your money

| | |
|:---:|---|
| ✅ | **Your agent confirms every order with you first.** It shows a summary and waits for your go-ahead, such as replying "confirm". That's the agent's behaviour, not a server block, so keep your AI app's tool-approval prompts on as a second check. |
| 🔒 | **It can move funds only between your own wallets.** Withdrawals go to your own address on Arbitrum. Sending to anyone else needs your sign-in on openfinance.tech and a code from your authenticator app. |
| ⚠️ | **It can still trade, with leverage.** A bad trade or a liquidation can lose money, and there are no server-side size or leverage limits. Fund only what you're willing to risk. |
| 🔑 | **Your wallets are yours.** Export the private keys from Settings → Export Keys, with a code from your authenticator app. |

**🧯 Two things to try that should fail**

1. ❌ Ask your agent to send USDC to an address that isn't yours. Your agent or the server refuses it (`403 EXTERNAL_RECIPIENT_NOT_ALLOWED`).
2. ❌ Replace your API key on the **External AI** page, then try the old key. It stops working at once. Replacing the key also ends every OAuth connection, so reconnect your apps afterwards.

Confirmation before an order is your agent's behaviour, not a server block. Keep your AI app's tool-approval prompts on as the check that doesn't depend on the model.

---

<a name="what-you-can-build"></a>

## 🏗️ What you can build

The same OpenFinance key that trades from a chat also powers your own apps and bots. Two ways to start:

- **No code: Mainframe.** In the OpenFinance app, open [Mainframe](https://openfinance.tech/mainframe), pick a blueprint (a ready-made prompt), connect GitHub and Vercel, and it builds and deploys your own copy. Builds use AI credits from your OpenFinance account.
- **With a coding agent.** Give Claude Code, Cursor or Codex one of the prompts below. It uses this MCP server, or the same key on the [REST API](https://docs.openfinance.tech).

<br />

### Ready-made Hyperliquid blueprints

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/ai-perps-dex.jpg" alt="AI assisted Perps dex, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>AI assisted Perps dex</h4>
      Your own Hyperliquid perps terminal: five indicators, an AI copilot that reads your chart, and an order ticket. Host it yourself.<br /><br />
      <a href="https://emporia-indicator.vercel.app/">Live demo</a> · <a href="https://github.com/openfinance-tech/self-hosted-perp-dex">Open source</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/pair-trader.jpg" alt="Pair Trader Dex, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>Pair Trader Dex</h4>
      Long one side, short the other: pairs and baskets of up to 4 markets, like BTC against NVDA, with a live ratio chart and one click to open both sides.<br /><br />
      <a href="https://openfinance.tech/mainframe">Build it on Mainframe</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/squiggly.jpg" alt="Squiggly, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>Squiggly</h4>
      See which coins are beating BTC: 25 Hyperliquid perps raced on one chart, then trade the leader from the side panel.<br /><br />
      <a href="https://openfinance.tech/mainframe">Build it on Mainframe</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/carry-bot.jpg" alt="Arb Funding, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>Arb Funding</h4>
      Earn the funding rate: hold the coin on spot, short the same coin's perp on Hyperliquid, and collect funding while the price risk cancels out.<br /><br />
      <a href="https://openfinance.tech/mainframe">Build it on Mainframe</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/updown-hip4.jpg" alt="HIP-4 Up/Down Edge, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>HIP-4 Up/Down Edge</h4>
      For Hyperliquid's BTC up-or-down windows: one held call per window, an alarm when it fires, and a track record.<br /><br />
      <a href="https://openfinance.tech/mainframe">Build it on Mainframe</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/the-monitor.jpg" alt="The Monitor <sub>(by Centaur)</sub>, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>The Monitor <sub>(by Centaur)</sub></h4>
      Every Hyperliquid perp with tracked traders on the chart: their entries, posts and positioning, and one click to copy a trade.<br /><br />
      <a href="https://social-perp-dex.vercel.app/">Live demo</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://openfinance.tech/mainframe"><img src="./assets/mainframe/portfolio-risk-tool.jpg" alt="Portfolio Risk Tool, a Hyperliquid app built on OpenFinance" width="100%" /></a>
      <h4>Portfolio Risk Tool</h4>
      One read-only screen for your whole book: Hyperliquid, Polymarket, wallets, IBKR and Robinhood, with exposure and risk against BTC and the S&amp;P 500.<br /><br />
      <a href="https://flood-trading-tool.vercel.app/">Live demo</a>
    </td>
    <td width="50%" valign="middle" align="center">
      <h3>➕</h3>
      <b>More on Mainframe</b><br /><br />
      Prediction-market tools, trading dashboards and websites, each one a prompt you can build and deploy.<br /><br />
      <a href="https://openfinance.tech/mainframe"><b>Browse the gallery →</b></a>
    </td>
  </tr>
</table>

<br />

### 🏛️ Host your own perp DEX

Run a Hyperliquid trading terminal under your own name. [**Self-Hosted Perp DEX with AI Agents**](https://github.com/openfinance-tech/self-hosted-perp-dex) is MIT-licensed: deploy it with one click on Vercel or from Mainframe, or run it on your computer. Visitors paste their own OpenFinance key, which stays in their browser tab, and the app can trade but can't withdraw.

<br />

### 🤖 Build a market-making bot

There's no market-making blueprint yet, but the pieces are all here: post-only orders (`Alo`), `modify_order` to move quotes without cancelling, `cancel_order`, `get_open_orders`, `get_user_fills` and `get_rate_limit`. Ask your coding agent:

```text
Build me a market-making bot for Hyperliquid that uses OpenFinance,
with my key in an environment variable.

Quote both sides of ETH with post-only orders 0.1% either side
of the mid price, $20 per side. Refresh the quotes every 10 seconds
with modify_order. Keep my net position under $100, and stop
everything if I'm down $10.

Start in dry-run mode that only logs what it would do.
Don't place real orders until I say "go live".
```

> [!CAUTION]
> Once a bot is live, it places orders **without asking you each time**. That's what you approve when you say "go live". Market making can lose money when prices move fast, and every fill pays fees: 0.025% to OpenFinance plus Hyperliquid's own. Run it with a small balance and a hard stop.

<br />

### 🛠️ More tools to build

| Idea | Ask your coding agent |
|---|---|
| **Funding scanner** | *"Every hour, list the Hyperliquid perps with the highest funding and alert me when any goes above 0.01% an hour."* |
| **Whale watcher** | *"Track these five wallets and alert me when any of them opens or closes a position over $100,000."* |
| **Stock-perp dashboard** | *"Build a page that lists every HIP-3 stock perp with its price, funding and 24h volume, sorted by volume."* |
| **Liquidation guard** | *"Check my positions every minute and warn me when any is within 5% of its liquidation price."* |

These read data only, so they can run on their own safely. Anything that trades should start in dry-run and wait for your "go live".

<a name="run-the-examples"></a>

## 🧑‍💻 Run the examples

Read-only scripts that connect with your API key and print the most traded Hyperliquid perps with their price, funding, open interest and maximum leverage. They never place orders.

```bash
export OPENFINANCE_API_KEY="open_..."   # from openfinance.tech → External AI (a Read only key is enough)

# TypeScript
cd examples/typescript && npm install && npx tsx list-markets.ts

# Python 3.10+
pip install mcp && python3 examples/python/list_markets.py
```

Add an exchange name to list its HIP-3 markets instead, for example `xyz` for stock perps: `npx tsx list-markets.ts xyz`.

Check the server is reachable without a key (a `401` is expected):

```bash
./scripts/check-connection.sh
```

---

<a name="troubleshooting"></a>

## 🩺 Troubleshooting

| Problem | Fix |
|---|---|
| `401 Unauthorized` | Not signed in, or the key is wrong. Re-run your app's sign-in, or check the key (it starts with `open_`). A key is shown only once, so if you've lost it, create a new one on **External AI**. |
| `403 read_only_key` | You connected with a read-only key. Reads work; orders, leverage changes and withdrawals need a full-access key. |
| `503 HYPERLIQUID_BUSY` on a read | Hyperliquid limits how often OpenFinance can read it, and that limit (or your share of it) is used up for the moment. Wait a few seconds, or up to a minute if the message says it's your share, and poll less often. Orders, cancels and transfers are never refused for this. |
| The tools don't appear | Most apps read MCP settings at startup. Fully quit and reopen, or reload the servers. |
| An order is rejected for funds | Ask *"What's my Hyperliquid balance?"*. USDC still on Arbitrum or another chain isn't in Hyperliquid yet: ask your agent to move it in. |
| `BAD_ORDER` | The order used long field names (`is_buy`, `sz`, `limit_px`). Hyperliquid wants `b`, `s`, `p`. Your agent can retry with the right names. |
| `UNKNOWN_COIN` | The market name doesn't exist. Stock and FX perps carry their exchange prefix, such as `xyz:NVDA`. Ask your agent to look the name up first. |
| A stock perp asks for **USDH** | A few HIP-3 exchanges settle in USDH. Ask your agent to swap a little USDC to USDH on Hyperliquid spot, then retry. |
| Leverage was refused | It's above the market's maximum. Ask for the market's current cap. |
| A withdrawal hasn't arrived | Withdrawals land on Arbitrum at your own address in about 5 minutes, minus the $1 fee. |
| `403 EXTERNAL_RECIPIENT_NOT_ALLOWED` | Agents can only move funds between your own wallets. Send to someone else from the Wallet page on openfinance.tech. |
| Hyperliquid says the region is restricted | Hyperliquid isn't available where you are. OpenFinance can't change that. |

---

<a name="faq"></a>

## ❓ FAQ

<details>
<summary><b>What does it cost?</b></summary>

OpenFinance charges 2.5 basis points (0.025%) per Hyperliquid trade, perps and spot, on top of Hyperliquid's own trading fees. Withdrawals to Arbitrum cost Hyperliquid's flat $1. There's no charge to connect.

</details>

<details>
<summary><b>Do I need KYC?</b></summary>

Not on OpenFinance. If you buy crypto by card, the card provider may ask for ID on its side.

</details>

<details>
<summary><b>Can it trade stocks, gold and FX?</b></summary>

Yes, as Hyperliquid HIP-3 perpetuals: US stocks and ETFs, indices, commodities such as gold and oil, currency pairs and some pre-IPO companies. They're perps that track the price, not shares. Options aren't part of this server; they stay in the OpenFinance app, through your own IBKR or Robinhood account.

</details>

<details>
<summary><b>Is there a testnet?</b></summary>

No. Your agent can build a paper-trading system that uses live prices instead (see [Paper trading](#paper-trading)), and you can start with a small amount.

</details>

<details>
<summary><b>Can I set a maximum position size or leverage?</b></summary>

Not on the server. Tell your agent your limits in a standing instruction (for example *"never use more than 3x or $100 per trade"*) and keep your app's approval prompts on. That's a request to the model, not a block on the server.

</details>

<details>
<summary><b>How is this different from a Hyperliquid agent (API) wallet?</b></summary>

An agent wallet is a key you approve on Hyperliquid that can trade but not withdraw, and self-hosted servers put it in your config. OpenFinance signs on its side, so your AI app only holds an OpenFinance sign-in or API key. Both can trade; neither can send your funds to someone else.

</details>

<details>
<summary><b>Can someone with my API key take my money?</b></summary>

Not by transfer: a key can only move funds between your own wallets. It can still trade, with leverage, which can lose money. There are no server-side trade limits, so keep it private, fund only what you're willing to risk, and replace it on the **External AI** page if it leaks.

</details>

<details>
<summary><b>Is the server open source?</b></summary>

No. The server is hosted by OpenFinance. This repository (the docs, example configs and scripts) is MIT-licensed.

</details>

---

<a name="for-ai-agents"></a>

## 🤖 For AI agents

Read [**AGENTS.md**](./AGENTS.md) first: how to connect, which action to call for each request, and the rules for money. A plain-text summary is in [**llms.txt**](./llms.txt). The short version:

1. Connect to `https://api.openfinance.tech/agent/mcp` (Streamable HTTP, OAuth or `x-api-key`).
2. Call `hyperliquid` with `get_account_summary` before anything about the user's balance, positions or funding.
3. Show a summary and wait for the user's go-ahead before every ✍️ action.
4. Funds only move between the user's own wallets.

---

<a name="related"></a>

## 🔗 Related

- [**OpenFinance MCP server**](https://github.com/openfinance-tech/mcp): every market and every AI client
- [**OpenFinance skills**](https://github.com/openfinance-tech/skills): `openfin-hyperliquid` teaches agents order fields, HIP-3 collateral and the unified account (`npx skills add openfinance-tech/skills -y`)
- [**Polymarket MCP**](https://github.com/openfinance-tech/polymarket-mcp): the same setup for prediction markets
- [**Self-Hosted Perp DEX with AI Agents**](https://github.com/openfinance-tech/self-hosted-perp-dex): an open-source Hyperliquid terminal you host
- [Hyperliquid MCP server](https://openfinance.tech/agents/hyperliquid-mcp-server) · [Hyperliquid MCP servers compared](https://openfinance.tech/agents/compare/hyperliquid-mcp-servers)
- [Security: what an agent can and can't do](https://openfinance.tech/security)

<sub>⚠️ Leveraged trading carries a high risk of loss, including liquidation. Nothing in this repository or in the server's responses is financial, investment or legal advice. AI agents make mistakes: review every order before you confirm it. Hyperliquid isn't available everywhere; you're responsible for following the laws where you live. Licensed under [MIT](./LICENSE).</sub>
