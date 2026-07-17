# Armchain V2 DEX SDK -- Overview

## Purpose

This SDK provides the interface layer for integrating Armchain's V2 DEX into the ARMswap cross-chain platform (https://armswap.com). ARMswap supports 30+ blockchains for bridging and swapping. This SDK enables ARMswap to add Armchain as a supported chain with native V2 DEX swap functionality.

## What This SDK Does

When a user on ARMswap wants to swap tokens on the Armchain network, this SDK handles:

1. Computing liquidity pair addresses from the deployed factory contract
2. Calculating swap output amounts given current on-chain reserves
3. Finding multi-hop routes through available pairs
4. Computing optimal trade execution with slippage protection
5. Encoding the exact calldata to send to the V2 Router contract

ARMswap's backend fetches pair reserves from Armchain, passes them to this SDK, gets back the encoded router call, and submits the transaction.

## What This SDK Does NOT Do

- It does not handle cross-chain bridging (that is ARMswap's core platform)
- It does not sign transactions (that happens in the wallet via @armchain-ethersv6/ethers)
- It does not interact with the blockchain directly (no RPC calls)
- It is a pure computation library: reserves in, calldata out

## Quantum-Safe Signing

All cryptographic utilities (address checksumming, hashing) use `@armchain-ethersv6/ethers`, a fork of ethers v6 that replaces ECDSA with MLDSA-44. When the resulting calldata is signed by a wallet using the same library, the signature is quantum-safe.

## Project Structure

```
armchain-dex/armchain-uniswap-sdk/
  package.json             Root workspace config
  .npmrc                   Registry config for @armchain scope
  README.md

  sdk-core/                @armchain/sdk-core
    src/
      chains.ts            Armchain chain IDs
      addresses.ts         V2 Factory and Router addresses
      constants.ts         TradeType, Rounding, BigintIsh
      entities/
        token.ts           ERC-20 token representation
        ether.ts           Native ARM currency
        weth9.ts           WARM (Wrapped ARM) addresses
        fractions/         CurrencyAmount, Percent, Price, Fraction

  v2-sdk/                  @armchain/v2-sdk
    src/
      constants.ts         INIT_CODE_HASH, fee constants (0.3%)
      router.ts            Swap call parameter encoding
      entities/
        pair.ts            Pair address computation, reserve math
        route.ts           Multi-hop token path
        trade.ts           Trade execution with slippage

  internal-docs/           This documentation
```
