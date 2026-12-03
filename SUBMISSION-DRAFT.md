# Long Tail submission — paste-ready draft

**Project name:** tripwire

**Track:** AI Agents (secondary fit: Analytics) — a mechanical pre-trade
safety check an autonomous trading agent calls before acting on a
candidate, combining CoinGecko's onchain pool data with three other
public signal sources into one verdict.

**One-line description:** A read-only safety-signal check for Solana meme
tokens — combines CoinGecko's Onchain DEX & Pools API, RugCheck, pump.fun's
creator history, and DexScreener's social field into one trust/caution/avoid
verdict, built for any trading agent (or person) deciding whether a token
is even worth looking at.

**What it does (longer):** Before any agent — human or automated — risks
money on a new Solana token, it has to answer the same question from
scratch: is this safe enough to even consider? That means checking rug
risk, whether the price already peaked, whether the creator is farming
launch fees instead of building something, and whether there's a real
audience behind it. `tripwire` answers all four with one command, using
only free, no-key public APIs, and fails closed — an API outage reports
"unknown," never a false "safe." It's read-only: no wallet, no private
key, no trade is ever placed.

**CoinGecko API use (specifically):** price and all-time-high detection
for the "late zone" / "dead runner" price-action check are built on
`api.geckoterminal.com` — CoinGecko's own Onchain DEX & Pools API.

**Links:** (fill in once pushed to the new GitHub account — repo URL,
demo video URL)

**Team:** (the new pseudonymous X handle goes here)
