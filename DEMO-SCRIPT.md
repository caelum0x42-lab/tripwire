# Demo video script (60-90 seconds)

Record a plain terminal screen capture following this script. No face, no
voice required if you'd rather caption it — but a short voiceover reads
better for judges.

**0:00-0:15 — the problem**
"Every meme-coin trading bot has to answer one question before it buys
anything: is this token safe enough to even look at? That usually means
checking rug risk, whether the price already peaked, whether the creator
is farming launch fees, and whether there's any real audience behind it —
four different APIs, by hand, every time. tripwire does all four in one
call."

**0:15-0:35 — show a real avoid verdict**
```
node dist/cli.js DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
```
Point out the real output: a real `avoid` verdict against a real mainnet
token, with the exact reason (LP-lock percentage) from RugCheck's live API
— not a canned example.

**0:35-0:50 — show the four signal sources**
Open `src/rugCheck.ts`, `src/athGate.ts`, `src/serialDevCheck.ts`,
`src/socialCheck.ts` briefly — one line each: "RugCheck for rug risk,
CoinGecko's onchain pools API for whether the price already topped out,
pump.fun's own creator API for launch-farming, DexScreener for whether
anyone's even talking about it."

**0:50-1:05 — run the test suite**
```
npm test
```
"10 tests, each one a specific real threshold — not just 'does it run.'"

**1:05-1:20 — close**
"It's read-only: no wallet, no key, no trade. It just answers the one
question every agent asks before it risks anything — and fails closed:
if an API's down, it says nothing, not 'safe.'"
