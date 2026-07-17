# PQ V2 DEX SDK

SDK for integrating Armchain's V2 DEX into [DEX](https://dex.example.com). Provides routing, pair computation, trade execution, and swap parameter encoding for the PQC-compatible network.

Built on a fork of the Uniswap V2 SDK with all cryptographic operations routed through `pqc-ethersjs/ethers` for MLDSA-44 (post-quantum) signing support.

## Packages

| Package | Purpose |
|---|---|
| `@pqc-uniswap-sdk/sdk-core` | Token, CurrencyAmount, Percent, Price, address validation |
| `@pqc-uniswap-sdk/v2-sdk` | Pair, Route, Trade, Router (swap call encoding) |

## Setup

```bash
export NPM_TOKEN=your-token
npm install
```

## Build

```bash
npm run build          # both packages
npm run build:core     # sdk-core only
npm run build:v2       # v2-sdk only
```

## Test

```bash
npm test               # all tests (462 tests across 18 suites)
npm run test:core      # sdk-core only
npm run test:v2        # v2-sdk only
```

## Placeholders

The following values need to be filled in with actual deployed contract data before production use. Search for `TODO` across the codebase.

| File | What to fill in |
|---|---|
| `sdk-core/src/chains.ts` | PQC mainnet and testnet chain IDs (currently 11820/11821) |
| `sdk-core/src/addresses.ts` | Deployed V2 Factory and Router addresses |
| `sdk-core/src/entities/weth9.ts` | Deployed WETH (Wrapped Ether) contract addresses |
| `v2-sdk/src/constants.ts` | INIT_CODE_HASH from the deployed factory |

See `internal-docs/PLACEHOLDERS.md` for detailed instructions on obtaining each value.

## Usage in DEX

```typescript
import { Token, CurrencyAmount, TradeType, Percent, ChainId } from '@pqc-uniswap-sdk/sdk-core'
import { Pair, Route, Trade, Router } from '@pqc-uniswap-sdk/v2-sdk'

// Define tokens on Armchain
const WETH = new Token(ChainId.PQC, warmAddress, 18, 'WETH', 'Wrapped Ether')
const USDC = new Token(ChainId.PQC, usdcAddress, 6, 'USDC', 'USD Coin')

// Create pair from on-chain reserves
const pair = new Pair(
  CurrencyAmount.fromRawAmount(WETH, reserve0),
  CurrencyAmount.fromRawAmount(USDC, reserve1)
)

// Build route and trade
const route = new Route([pair], WETH, USDC)
const trade = new Trade(route, CurrencyAmount.fromRawAmount(WETH, amountIn), TradeType.EXACT_INPUT)

// Get router calldata for DEX to execute
const { methodName, args, value } = Router.swapCallParameters(trade, {
  allowedSlippage: new Percent(50, 10000),
  recipient: userAddress,
  ttl: 1200
})
```

## Documentation

See `internal-docs/` for detailed technical documentation:

- `OVERVIEW.md` -- architecture and project structure
- `ARMSWAP-INTEGRATION.md` -- step-by-step integration guide
- `PLACEHOLDERS.md` -- deployment values to fill in
- `PUBLISHING.md` -- how to publish to the registry
- `ETHERS-CHANGES.md` -- ethers v5 to v6 migration notes

## License

MIT
