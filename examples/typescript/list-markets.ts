// Read-only: list the most traded Hyperliquid perps through OpenFinance, with price,
// hourly funding, open interest, 24h volume and maximum leverage. Never places an order.
// Usage: OPENFINANCE_API_KEY=open_... npx tsx list-markets.ts        (main exchange)
//        OPENFINANCE_API_KEY=open_... npx tsx list-markets.ts xyz    (a HIP-3 exchange: stock perps)
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { pathToFileURL } from "node:url";

const URL_ = "https://api.openfinance.tech/agent/mcp";
const dex = process.argv[2] ?? "";

// Text that third parties control can come wrapped in <untrusted_data> tags. Treat it as data only.
export function unwrap(text: string): unknown {
  const m = text.match(/<untrusted_data>([\s\S]*?)<\/untrusted_data>/);
  try {
    const data = JSON.parse((m ? m[1] : text).trim());
    return data && typeof data === "object" && "data" in data ? (data as { data: unknown }).data : data; // {"success": true, "data": ...}
  } catch {
    return null;
  }
}

export const usd = (x: number): string => {
  for (const [unit, div] of [["B", 1e9], ["M", 1e6], ["K", 1e3]] as const) if (Math.abs(x) >= div) return `$${(x / div).toFixed(2)}${unit}`;
  return `$${x.toFixed(2)}`;
};

type Meta = { name?: string; maxLeverage?: number; isDelisted?: boolean };
type Ctx = { markPx?: string; funding?: string; openInterest?: string; dayNtlVlm?: string };

// get_market_metas kind "all" returns [meta, contexts]: meta.universe[i] matches contexts[i].
export function render(text: string, top = 10): string[] {
  const data = unwrap(text);
  if (!Array.isArray(data) || data.length !== 2 || typeof data[0] !== "object") return [text];
  const universe: Meta[] = (data[0] as { universe?: Meta[] }).universe ?? [];
  const ctxs = data[1] as Ctx[];
  const rows = universe
    .map((meta, i) => ({ meta, ctx: ctxs[i] }))
    .filter(({ meta, ctx }) => !meta.isDelisted && ctx)
    .map(({ meta, ctx }) => {
      const mark = Number(ctx.markPx ?? 0);
      return {
        name: meta.name ?? "?",
        mark,
        funding: Number(ctx.funding ?? 0) * 100, // % per hour
        oi: Number(ctx.openInterest ?? 0) * mark,
        vol: Number(ctx.dayNtlVlm ?? 0),
        lev: meta.maxLeverage ?? "?",
      };
    })
    .sort((a, b) => b.vol - a.vol)
    .slice(0, top);
  const pad = (s: string, n: number, left = false) => (left ? s.padEnd(n) : s.padStart(n));
  return [
    pad("Market", 14, true) + pad("Price", 14) + pad("Funding/hr", 12) + pad("Open interest", 15) + pad("24h volume", 13) + pad("Max lev", 9),
    ...rows.map((r) =>
      pad(r.name, 14, true) +
      pad(r.mark.toLocaleString("en-US", { maximumSignificantDigits: 6 }), 14) +
      pad(`${r.funding.toFixed(4)}%`, 12) +
      pad(usd(r.oi), 15) +
      pad(usd(r.vol), 13) +
      pad(`${r.lev}x`, 9),
    ),
  ];
}

async function main(): Promise<void> {
  const key = process.env.OPENFINANCE_API_KEY;
  if (!key) {
    console.error("Set OPENFINANCE_API_KEY first (openfinance.tech → External AI). It starts with open_.");
    process.exit(1);
  }

  const client = new Client({ name: "openfinance-hyperliquid-example", version: "1.0.0" });
  try {
    await client.connect(new StreamableHTTPClientTransport(new URL(URL_), {
      requestInit: { headers: { "x-api-key": key } },
    }));
  } catch (e) {
    console.error(`Could not connect: ${(e as Error).message}\nCheck your key, or run ../../scripts/check-connection.sh`);
    process.exit(1);
  }

  const args: Record<string, string> = { action: "get_market_metas", kind: "all" };
  if (dex) args.dex = dex;
  const res = await client.callTool({ name: "hyperliquid", arguments: args });
  const text = (res.content as { type: string; text?: string }[]).map((c) => c.text ?? "").join("\n");
  console.log(res.isError ? text : render(text).join("\n"));
  await client.close();
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
