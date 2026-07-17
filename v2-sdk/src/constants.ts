import { Percent, V2_FACTORY_ADDRESSES } from '@armchain/sdk-core'
import JSBI from 'jsbi'

export const FACTORY_ADDRESS_MAP: { [chainId: number]: string } = V2_FACTORY_ADDRESSES

// TODO: Replace with the actual init code hash from the deployed V2 Factory on Armchain.
// Obtain by calling factory.INIT_CODE_PAIR_HASH() or by hashing the V2 Pair bytecode.
export const INIT_CODE_HASH = '0x0000000000000000000000000000000000000000000000000000000000000000'

export const MINIMUM_LIQUIDITY = JSBI.BigInt(1000)

export const ZERO = JSBI.BigInt(0)
export const ONE = JSBI.BigInt(1)
export const FIVE = JSBI.BigInt(5)
export const _997 = JSBI.BigInt(997)
export const _1000 = JSBI.BigInt(1000)
export const BASIS_POINTS = JSBI.BigInt(10000)

export const ZERO_PERCENT = new Percent(ZERO)
export const ONE_HUNDRED_PERCENT = new Percent(ONE)
