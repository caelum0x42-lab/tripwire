# tripwire

A read-only safety-signal check for Solana meme tokens, built for the Long
Tail hackathon (CoinGecko API + Superteam).

`tripwire <mint>` pulls four independent, free, no-key signals and reports a
single verdict — `trust`, `caution`, or `avoid` — with the exact reasons
behind it:

- **Rug risk** — [RugCheck](https://rugcheck.xyz)'s report API: danger-level
  risks, normalised risk score, LP-lock percentage, mutable metadata,
  creator token balance, insider holder concentration, and insider/bundler
  wallet networks.
- **Price action** — [CoinGecko's Onchain DEX & Pools API](https://www.geckoterminal.com/)
  (`api.geckoterminal.com`, CoinGecko's own onchain data product): is the
  current price a genuine new high, a "late zone" price stuck just under an
  old high, or a "dead runner" whose high is both old and far above the
  current price?
- **Creator history** — [pump.fun](https://pump.fun)'s public creator-coin
  API: how many coins has this wallet launched in the last 24 hours, and
  what share of its lifetime coins ever migrated to a real market? A wallet
  that launches far more than it ever migrates is farming creator-curve
  fees, not building something.
- **Social presence** — [DexScreener](https://dexscreener.com)'s token-info
  field: does the token's primary pool even list an X/Twitter account?

Every check fails closed: if an API errors out after retries, `tripwire`
reports nothing rather than guessing "safe."

## Use

```
npm install
npm run build
node dist/cli.js <solana-mint-address>
```

Prints a JSON report and exits `0` for `trust`/`caution`, `1` for `avoid`,
`2` if a check could not complete.

## Not investment advice

This is a mechanical signal check, not a recommendation to buy, sell, or
trade anything. It reports what four public data sources already say about
a token; it does not predict price, and `trust` does not mean "safe to
buy" — it means "none of these four checks found a reason not to."

## Tests

```
npm test
```

10 tests, each one asserting a specific real threshold (danger risk, 3+
insider networks, late-zone/dead-runner price shapes, serial-dev launch
rate, missing social presence, and the fail-closed retry behavior) against
mocked API responses. `node dist/cli.js <mint>` also runs against the real
live APIs — see `DEMO-SCRIPT.md`.

## License

MIT — see `LICENSE`.
