import { Token } from './token'
import { ChainId } from '../chains'

/**
 * WARM (Wrapped ARM) token addresses on Armchain.
 * The native currency on Armchain is ARM; WARM is its wrapped ERC-20 equivalent.
 */
export const WETH9: { [chainId: number]: Token } = {
  // TODO: Replace with actual deployed WARM contract address on Armchain mainnet
  [ChainId.ARMCHAIN]: new Token(ChainId.ARMCHAIN, '0x0000000000000000000000000000000000000000', 18, 'WARM', 'Wrapped ARM'),
  // TODO: Replace with actual deployed WARM contract address on Armchain testnet
  [ChainId.ARMCHAIN_TESTNET]: new Token(ChainId.ARMCHAIN_TESTNET, '0x0000000000000000000000000000000000000000', 18, 'WARM', 'Wrapped ARM'),
}
