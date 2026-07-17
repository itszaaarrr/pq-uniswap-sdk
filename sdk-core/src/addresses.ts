import { ChainId } from './chains'

type AddressMap = { [chainId: number]: string }

// TODO: Replace with actual deployed V2 Factory address on Armchain
export const V2_FACTORY_ADDRESSES: AddressMap = {
  [ChainId.ARMCHAIN]: '0x0000000000000000000000000000000000000000',
  [ChainId.ARMCHAIN_TESTNET]: '0x0000000000000000000000000000000000000000',
}

// TODO: Replace with actual deployed V2 Router address on Armchain
export const V2_ROUTER_ADDRESSES: AddressMap = {
  [ChainId.ARMCHAIN]: '0x0000000000000000000000000000000000000000',
  [ChainId.ARMCHAIN_TESTNET]: '0x0000000000000000000000000000000000000000',
}
