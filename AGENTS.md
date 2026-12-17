# AGENTS.md: Hyperliquid through OpenFinance

A short brief for AI agents and coding assistants. People should start with [README.md](./README.md).

## Connect

- URL: `https://api.openfinance.tech/agent/mcp` (Streamable HTTP, hosted, nothing to install)
- Auth: OAuth 2.1 (discovered from the `WWW-Authenticate` header on a `401`), or the header `x-api-key: open_...`
- A `401` without credentials is expected: the server is up and the client must sign in.
- Tool: `hyperliquid`, with an `action` parameter. Pass only the parameters that action needs.

## Pick the action

| The user asks | Call `hyperliquid` with |
|---|---|
| "price of X" | `get_all_mids` {} |
| "funding / open interest / volume" | `get_market_metas` {} (the 20 most traded main-exchange perps), { coin: "BTC" } for one market, or { dex: "xyz" } for a HIP-3 exchange. Rows: `coin`, `markPx`, `funding`, `oi`, `vol24h`, `maxLeverage` |
| "list stock / FX / commodity perps" | `get_perp_categories` {}, then filter by category |
| "max leverage for X", "exact market name" | `get_market_metas` { coin } or { query } (a HIP-3 name such as `xyz:TSLA` picks its exchange): use the row's `coin` and read `maxLeverage` |
| "order book", "chart" | `get_l2_book` { coin } / `get_candle_snapshot` { coin, interval, startTime } |
| "my balance / positions / liquidation price" | `get_account_summary` {}: one call covers every exchange plus spot. `clearinghouseState` is keyed by exchange (`native` is the main one). Free USDC = `clearinghouseState.native.withdrawable` + spot USDC `total` |
| "what is wallet X doing" | Any account read with { address }, or `get_batch_portfolio_states` { users: [...] } for up to 5 other wallets per call |
| "long / short $X of Y at Nx" | `get_market_metas` { coin } (exact name, maxLeverage), `update_leverage` { coin, leverage, isCross: true } if needed, then `place_order` after the user confirms |
| "take profit / stop loss on my position" | `place_order` with trigger orders (`t: { trigger: { isMarket: true, triggerPx, tpsl } }`, `r: true`) and `grouping: "positionTpsl"` |
| "close my position" / "close half" | `get_account_summary` for the size, then `place_order` on the opposite side with `r: true` |
| "buy over 30 minutes" | `place_twap_order` { coin, b, s, m: 30 } |
| "cancel" / "change my order" | `get_open_orders`, then `cancel_order` { cancels: [{ coin, o }] } or `modify_order` |
| "deposit", "how do I fund it" | `get_deposit_address` {}, then move USDC in with `relay_get_quote` + `relay_execute` (destinationChainId `1337`, recipient left empty) |
| "withdraw" | `withdraw_to_arbitrum` { amount } (to the user's own Arbitrum address, $1 fee) |
| "outcome markets", "Yes/No bets" | `get_outcome_meta` {}: show `binaryMarkets` and `questionMarkets` as two separate lists |

## Rules

1. **Confirm every write.** Before any order, cancel, modify, leverage or margin change, TWAP, outcome split or merge, or withdrawal, show the user a summary (market, side, size in dollars and in the asset, leverage, order type, trigger prices, estimated liquidation price, fees) and wait for their explicit go-ahead (for example "confirm" or "yes") in the current conversation.
2. **Funds only move between the user's own wallets.** The server refuses any other recipient with `403 EXTERNAL_RECIPIENT_NOT_ALLOWED`. Don't look for another route. Sending to someone else happens on the Wallet page at openfinance.tech, with an authenticator code.
3. **Hyperliquid takes USDC only, and only once it's inside Hyperliquid.** USDC at the user's address on Arbitrum or another chain is not deposited until it's moved in with Relay (chain `1337`). Never say that sending USDC to the address on Arbitrum deposits it, never give out a bridge contract address, and never suggest HyperEVM for trading funds.
4. **Use the short order fields.** `place_order` takes `{ coin, b, p, s, r, t }`, with price and size as strings. Long names (`is_buy`, `sz`, `limit_px`, `order_type`, `reduce_only`) are refused with `BAD_ORDER`. Send `coin` as the exact market name (`"BTC"`, `"xyz:NVDA"`, `"PURR/USDC"`); the server looks up the asset id, so don't compute `a` yourself. A bare name such as `"HYPE"` is always the perp.
5. **Unified account first.** Before the first order, if `get_user_abstraction` (or `userAbstraction` in the account summary) is `default` or `disabled` and the account has USDC, call `set_user_abstraction` { abstraction: "u" } once. Tell the user; it doesn't need a separate confirmation.
6. **HIP-3 collateral.** Most HIP-3 exchanges settle in USDC. If an order fails with `insufficientCollateral` asking for USDH, offer to swap USDC to USDH on Hyperliquid spot (`USDH/USDC`, IOC) as its own confirmed step, then retry.
7. **HIP-4 outcome sides.** Each outcome's `sideSpecs` lists its sides in order, and the side number is that position. In today's markets the first side is **Yes (0)** and the second is **No (1)**. The coin is `#` + (10 × outcome + side). Read `sideSpecs` rather than assuming, and render names from `metadata` because display names such as "Recurring" repeat.
8. **Respect leverage caps.** Never request more than `maxLeverage` for the market. Caps fall as positions grow.
9. **Paper trading:** there is no testnet. You can build a paper-trading system for the user: use read actions for live prices and funding, keep a ledger of each paper trade and its P&L, and place nothing real until they say to go live.

Install the matching skill for deeper rules: `npx skills add openfinance-tech/skills -y` (`openfin-hyperliquid`).

## More

- Per-app guides: [docs/](./docs/README.md) (Claude, ChatGPT, Grok, Meta Muse, OpenClaw, Hermes Agent, Claude Code, Codex, Cursor)
- Full setup for every client: [openfinance-tech/mcp](https://github.com/openfinance-tech/mcp)
- Skill with deeper Hyperliquid rules: `openfin-hyperliquid` in [openfinance-tech/skills](https://github.com/openfinance-tech/skills)
- Plain-text summary: [llms.txt](./llms.txt)
