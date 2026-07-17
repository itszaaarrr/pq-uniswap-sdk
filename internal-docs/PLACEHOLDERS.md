# Placeholders -- Values To Fill In

These are all the placeholder values in the SDK that need to be replaced with actual deployed contract data before production use. Each is marked with a `TODO` comment in the source code.


## sdk-core/src/chains.ts

**Armchain chain IDs**

```typescript
ARMCHAIN = 11820,         // TODO: actual mainnet chain ID
ARMCHAIN_TESTNET = 11821, // TODO: actual testnet chain ID
```

How to get: These are configured in the Armchain client (armchain-client genesis config). Check with the network team for the official chain IDs.


## sdk-core/src/addresses.ts

**V2 Factory address**

```typescript
[ChainId.ARMCHAIN]: '0x0000000000000000000000000000000000000000',
```

How to get: After deploying the V2 Factory contract on Armchain, use the deployed contract address. If already deployed via armchain-dex, check `deployments/latest.json` or the deploy script output.

**V2 Router address**

```typescript
[ChainId.ARMCHAIN]: '0x0000000000000000000000000000000000000000',
```

How to get: After deploying the V2 Router contract on Armchain. Same as above.


## sdk-core/src/entities/weth9.ts

**WARM (Wrapped ARM) contract address**

```typescript
[ChainId.ARMCHAIN]: new Token(ChainId.ARMCHAIN, '0x0000...', 18, 'WARM', 'Wrapped ARM'),
```

How to get: After deploying the WARM contract on Armchain. The WARM contract is equivalent to WETH on Ethereum -- it wraps the native ARM token into an ERC-20.


## v2-sdk/src/constants.ts

**INIT_CODE_HASH**

```typescript
export const INIT_CODE_HASH = '0x0000000000000000000000000000000000000000000000000000000000000000'
```

How to get: Two options:
1. Call `factory.INIT_CODE_PAIR_HASH()` on the deployed V2 Factory contract
2. Compute `keccak256(V2 Pair.bytecode)` from the compiled contract artifacts

This hash is critical. It is used to compute pair addresses deterministically via CREATE2. If it is wrong, the SDK will calculate incorrect pair addresses and all swaps will fail.


## Filling In The Values

Once you have the values, search for `TODO` across the project:

```bash
grep -rn "TODO" sdk-core/src/ v2-sdk/src/
```

Replace each placeholder with the actual value. After filling in all values, the SDK is production-ready for ARMswap integration.
