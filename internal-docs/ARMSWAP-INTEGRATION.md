# ARMswap Integration Guide

## How ARMswap Uses This SDK

ARMswap is a cross-chain bridge and swap platform. When it adds Armchain as a supported network, the swap flow on Armchain uses this SDK:

```
User selects Armchain swap on ARMswap
        |
        v
ARMswap backend fetches pair reserves from Armchain RPC
        |
        v
SDK computes: pair address, route, trade amounts, slippage
        |
        v
SDK encodes router calldata (methodName + args + value)
        |
        v
ARMswap submits transaction to Armchain via wallet/signer
        |
        v
Wallet signs with MLDSA-44 via @armchain-ethersv6/ethers
        |
        v
Transaction executed on Armchain
```


## Integration Steps

### 1. Install the SDK

Add to ARMswap's `.npmrc`:
```
@armchain-ethersv6:registry=http:@armchain:registry=http:```

Install:
```bash
npm install @armchain/sdk-core @armchain/v2-sdk @armchain-ethersv6/ethers
```

### 2. Fetch pair reserves from Armchain

Use `@armchain-ethersv6/ethers` to read reserves from the pair contract:

```typescript
import { ethers } from '@armchain-ethersv6/ethers'

const provider = new ethers.JsonRpcProvider('https://rpc.armchain.io')
const pairContract = new ethers.Contract(pairAddress, [
  'function getReserves() view returns (uint112, uint112, uint32)'
], provider)

const [reserve0, reserve1] = await pairContract.getReserves()
```

### 3. Compute the trade

```typescript
import { Token, CurrencyAmount, TradeType, Percent, ChainId } from '@armchain/sdk-core'
import { Pair, Route, Trade, Router } from '@armchain/v2-sdk'

const tokenA = new Token(ChainId.ARMCHAIN, tokenAAddress, 18, 'TOKA')
const tokenB = new Token(ChainId.ARMCHAIN, tokenBAddress, 18, 'TOKB')

const pair = new Pair(
  CurrencyAmount.fromRawAmount(tokenA, reserve0.toString()),
  CurrencyAmount.fromRawAmount(tokenB, reserve1.toString())
)

const route = new Route([pair], tokenA, tokenB)
const trade = new Trade(
  route,
  CurrencyAmount.fromRawAmount(tokenA, amountIn),
  TradeType.EXACT_INPUT
)
```

### 4. Encode and execute the swap

```typescript
const swapParams = Router.swapCallParameters(trade, {
  allowedSlippage: new Percent(50, 10000), // 0.5%
  recipient: userAddress,
  ttl: 1200 // 20 minutes
})

// swapParams contains:
// - methodName: e.g. "swapExactTokensForTokens"
// - args: encoded parameters
// - value: ETH/ARM value to send (for native token swaps)

const routerContract = new ethers.Contract(routerAddress, routerAbi, signer)
const tx = await routerContract[swapParams.methodName](...swapParams.args, {
  value: swapParams.value
})
```

### 5. Multi-hop routing

For tokens without a direct pair, the SDK supports multi-hop:

```typescript
const pairAB = new Pair(/* tokenA <-> tokenB reserves */)
const pairBC = new Pair(/* tokenB <-> tokenC reserves */)

const route = new Route([pairAB, pairBC], tokenA, tokenC)
const trade = new Trade(route, amount, TradeType.EXACT_INPUT)
```

### 6. Price impact and mid price

```typescript
// Mid price of the pair
const midPrice = pair.token0Price // price of token0 in terms of token1

// Price impact of the trade
const priceImpact = trade.priceImpact // Percent object
```

### 7. Liquidity operations

```typescript
// Calculate LP tokens minted for a given deposit
const liquidityMinted = pair.getLiquidityMinted(totalSupply, tokenAmountA, tokenAmountB)

// Calculate underlying token amounts for a given LP token amount
const tokenAAmount = pair.getLiquidityValue(tokenA, totalSupply, liquidity)
```


## Router Methods

The SDK encodes calls to the following V2 Router methods:

| Method | When Used |
|---|---|
| `swapExactTokensForTokens` | Exact input, token-to-token |
| `swapTokensForExactTokens` | Exact output, token-to-token |
| `swapExactETHForTokens` | Exact input, native ARM to token |
| `swapETHForExactTokens` | Exact output, native ARM to token |
| `swapExactTokensForETH` | Exact input, token to native ARM |
| `swapTokensForExactETH` | Exact output, token to native ARM |

Fee-on-transfer variants (with `SupportingFeeOnTransferTokens` suffix) are also available via the `feeOnTransfer` option.


## Fee Model

The SDK uses the standard V2 fee of 0.3% per swap. This is hardcoded as the `997/1000` ratio in the pair math.
