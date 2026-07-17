# @pqc-uniswap-sdk/sdk-core

Core entities and utilities for the PQ V2 DEX SDK.

Provides Token, CurrencyAmount, Percent, Price, Fraction, address validation, and chain configuration for Armchain.

## Installation

```bash
npm install @pqc-uniswap-sdk/sdk-core
```

## Key Exports

- `Token`, `Ether`, `WETH9` -- currency representations
- `CurrencyAmount`, `Percent`, `Price`, `Fraction` -- math primitives
- `ChainId` -- Armchain chain identifiers
- `V2_FACTORY_ADDRESSES`, `V2_ROUTER_ADDRESSES` -- deployed contract addresses
- `validateAndParseAddress` -- checksum address validation
