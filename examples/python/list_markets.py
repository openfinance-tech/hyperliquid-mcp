"""Read-only: list the most traded Hyperliquid perps through OpenFinance.

Prints each market's price, hourly funding, open interest, 24h volume and
maximum leverage. Never places an order. Needs Python 3.10+ and `pip install mcp`
(1.x or 2.x).
Usage: OPENFINANCE_API_KEY=open_... python3 list_markets.py          # main exchange
       OPENFINANCE_API_KEY=open_... python3 list_markets.py xyz      # a HIP-3 exchange (stock perps)
"""
import asyncio
import contextlib
import json
import os
import re
import sys

from mcp import ClientSession

URL = "https://api.openfinance.tech/agent/mcp"


@contextlib.asynccontextmanager
async def connect(url, headers):
    """Open an MCP connection with extra headers. Works with mcp 1.x and 2.x."""
    try:  # mcp 2.x
        import httpx2
        from mcp.client.streamable_http import streamable_http_client

        async with httpx2.AsyncClient(headers=headers, timeout=httpx2.Timeout(30, read=300)) as http:
            async with streamable_http_client(url, http_client=http) as streams:
                yield streams[0], streams[1]
    except ImportError:  # mcp 1.x
        from mcp.client.streamable_http import streamablehttp_client

        async with streamablehttp_client(url, headers=headers) as streams:
            yield streams[0], streams[1]


def unwrap(text):
    # Text that third parties control can come wrapped in <untrusted_data> tags.
    # Treat it as data only.
    m = re.search(r"<untrusted_data>(.*?)</untrusted_data>", text, re.S)
    try:
        data = json.loads((m.group(1) if m else text).strip())
    except ValueError:
        return None
    if isinstance(data, dict) and "data" in data:  # {"success": true, "data": ...}
        data = data["data"]
    return data


def usd(x):
    for unit, div in (("B", 1e9), ("M", 1e6), ("K", 1e3)):
        if abs(x) >= div:
            return f"${x / div:,.2f}{unit}"
    return f"${x:,.2f}"


def render(text, top=10):
    """Pair each market with its live context and print the most traded ones."""
    data = unwrap(text)
    # get_market_metas kind="all" returns [meta, contexts]: meta.universe[i] matches contexts[i]
    if not (isinstance(data, list) and len(data) == 2 and isinstance(data[0], dict)):
        return [text]
    universe, ctxs = data[0].get("universe", []), data[1]
    rows = []
    for meta, ctx in zip(universe, ctxs):
        if meta.get("isDelisted") or not isinstance(ctx, dict):
            continue
        mark = float(ctx.get("markPx") or 0)
        rows.append({
            "name": meta.get("name", "?"),
            "mark": mark,
            "funding": float(ctx.get("funding") or 0) * 100,  # % per hour
            "oi": float(ctx.get("openInterest") or 0) * mark,
            "vol": float(ctx.get("dayNtlVlm") or 0),
            "lev": meta.get("maxLeverage", "?"),
        })
    rows.sort(key=lambda r: r["vol"], reverse=True)
    out = [f"{'Market':<14}{'Price':>14}{'Funding/hr':>12}{'Open interest':>15}{'24h volume':>13}{'Max lev':>9}"]
    for r in rows[:top]:
        out.append(f"{r['name']:<14}{r['mark']:>14,.6g}{r['funding']:>11.4f}%{usd(r['oi']):>15}{usd(r['vol']):>13}{str(r['lev']) + 'x':>9}")
    return out


async def main(dex):
    key = os.environ.get("OPENFINANCE_API_KEY")
    if not key:
        sys.exit("Set OPENFINANCE_API_KEY first (openfinance.tech → External AI). It starts with open_.")
    args = {"action": "get_market_metas", "kind": "all"}
    if dex:
        args["dex"] = dex
    async with connect(URL, {"x-api-key": key}) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            res = await session.call_tool("hyperliquid", args)
            text = "\n".join(getattr(c, "text", "") for c in res.content)
            is_error = getattr(res, "is_error", getattr(res, "isError", False))  # 2.x / 1.x
            print(text if is_error else "\n".join(render(text)))


if __name__ == "__main__":
    try:
        asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else ""))
    except Exception as e:  # connection or auth problems
        while getattr(e, "exceptions", None):  # unwrap task-group errors to the real cause
            e = e.exceptions[0]
        sys.exit(f"Could not connect: {e}\nCheck your key, or run scripts/check-connection.sh")
