# ethers.js Migration Summary

All SDK files that previously depended on ethers v5 (`@ethersproject/*` or `ethers`) have been migrated to `@armchain-ethersv6/ethers` (ethers v6 fork with MLDSA-44).

## Why

- Standard ethers.js uses ECDSA for signing
- `@armchain-ethersv6/ethers` replaces ECDSA with MLDSA-44, a NIST-standardized post-quantum signature scheme
- By using this fork throughout the SDK, all hashing and address operations are consistent with Armchain's quantum-safe toolchain

## Changes Made

### sdk-core/src/utils/validateAndParseAddress.ts

- `getAddress` was imported from `@ethersproject/address`
- Changed to `import { getAddress } from '@armchain-ethersv6/ethers'`

### sdk-core/src/utils/computeZksyncCreate2Address.ts

- Multiple imports from `@ethersproject/bytes`, `@ethersproject/keccak256`
- Consolidated to single import from `@armchain-ethersv6/ethers`
- `hexZeroPad` replaced with `zeroPadValue` (ethers v6 API)
- `BytesLike` is a type-only import

### sdk-core/src/entities/token.ts

- `BigNumber` from ethers v5 was used for fee comparisons
- Replaced with native `bigint` (ethers v6 drops BigNumber in favor of native bigint)
- Comparisons like `buyFeeBps.gt(BigNumber.from(0))` became `buyFeeBps >= 0n`

### v2-sdk/src/entities/pair.ts

- `keccak256` and `pack` from `@ethersproject/solidity`
- Changed to `solidityPackedKeccak256` and `solidityPacked` from `@armchain-ethersv6/ethers`
- `getCreate2Address` changed from `@ethersproject/address` to `@armchain-ethersv6/ethers`

## Quick Reference

| ethers v5 | @armchain-ethersv6/ethers (v6) |
|---|---|
| `import { getAddress } from '@ethersproject/address'` | `import { getAddress } from '@armchain-ethersv6/ethers'` |
| `import { keccak256, pack } from '@ethersproject/solidity'` | `import { solidityPackedKeccak256, solidityPacked } from '@armchain-ethersv6/ethers'` |
| `import { getCreate2Address } from '@ethersproject/address'` | `import { getCreate2Address } from '@armchain-ethersv6/ethers'` |
| `BigNumber.from(x)` | `BigInt(x)` or `bigint` literal |
| `hexZeroPad(value, length)` | `zeroPadValue(value, length)` |
