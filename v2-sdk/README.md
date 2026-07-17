# @pqc-uniswap-sdk/v2-sdk

V2 DEX SDK for Armchain. Handles pair address computation, route finding, trade calculation, and router call encoding.

## Installation

```bash
npm install @pqc-uniswap-sdk/v2-sdk
```

## Key Exports

- `Pair`, `computePairAddress` -- liquidity pair logic and CREATE2 address derivation
- `Route` -- multi-hop token path through pairs
- `Trade` -- trade execution with slippage, price impact, and best-route finding
- `Router` -- encodes swap calldata for the V2 Router contract
- `FACTORY_ADDRESS_MAP`, `INIT_CODE_HASH` -- deployment constants
