export enum ChainId {
  // TODO: Replace with actual Armchain mainnet chain ID once live
  ARMCHAIN = 11820,
  // TODO: Replace with actual Armchain testnet chain ID
  ARMCHAIN_TESTNET = 11821,
}

export const SUPPORTED_CHAINS = [ChainId.ARMCHAIN, ChainId.ARMCHAIN_TESTNET] as const
export type SupportedChainsType = (typeof SUPPORTED_CHAINS)[number]

export enum NativeCurrencyName {
  ARM = 'ARM',
}
