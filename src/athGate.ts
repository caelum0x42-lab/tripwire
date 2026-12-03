import { fetchJson } from "./fetchJson.js";
import { ATH } from "./constants.js";
import type { AthResult } from "./types.js";

/**
 * CoinGecko's Onchain DEX & Pools API (api.geckoterminal.com — CoinGecko's
 * own onchain data product, no key required for these read endpoints):
 * current price vs. the token's top pool's all-time-high hourly close.
 * Flags two shapes that look tradeable but aren't: a "late zone" price
 * near a high it never actually beats, and a "dead runner" whose high is
 * old and price has fallen well off it.
 */
export async function athGate(mint: string): Promise<AthResult> {
  const tok = await fetchJson(`https://api.geckoterminal.com/api/v2/networks/solana/tokens/${mint}`);
  const attrs = tok?.data?.attributes ?? {};
  const price = Number(attrs.price_usd);
  const poolId = tok?.data?.relationships?.top_pools?.data?.[0]?.id;
  if (!poolId || !(price > 0)) return { ok: false, reason: "no pool/price for ATH" };

  const pool = String(poolId).replace(/^solana_/, "");
  const candles = await fetchJson(
    `https://api.geckoterminal.com/api/v2/networks/solana/pools/${pool}/ohlcv/hour?limit=${ATH.candleLimit}&currency=usd`,
  );
  const rows: any[] = (candles?.data?.attributes?.ohlcv_list ?? []).filter((r: any[]) => Number(r[2]) > 0);
  if (!rows.length) return { ok: false, reason: "no OHLCV for ATH" };

  const athRow = rows.reduce((best, r) => (Number(r[2]) > Number(best[2]) ? r : best), rows[0]);
  const ath = Number(athRow[2]);
  const ratio = price / ath;
  const athAgeH = (Date.now() / 1000 - Number(athRow[0])) / 3600;
  const seen = { ratioPct: Math.round(ratio * 100), athAgeH: Number(athAgeH.toFixed(1)) };

  if (price > ath) return { ok: true, fresh: true, ...seen };
  if (ratio >= ATH.lateRatio) return { ok: false, reason: `late zone, ${seen.ratioPct}% of ATH (no new high)`, ...seen };
  if (athAgeH > ATH.deadAfterH && ratio < ATH.deadRatio) {
    return { ok: false, reason: `dead runner: ATH ${seen.athAgeH}h old, price ${seen.ratioPct}% of it`, ...seen };
  }
  return { ok: true, ...seen };
}
