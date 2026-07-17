import { V2_FACTORY_ADDRESSES, V2_ROUTER_ADDRESSES } from './addresses'
import { ChainId } from './chains'

describe('addresses', () => {
  describe('V2 factory addresses', () => {
    it('should have an entry for Armchain mainnet', () => {
      expect(V2_FACTORY_ADDRESSES[ChainId.ARMCHAIN]).toBeDefined()
    })

    it('should have an entry for Armchain testnet', () => {
      expect(V2_FACTORY_ADDRESSES[ChainId.ARMCHAIN_TESTNET]).toBeDefined()
    })
  })

  describe('V2 router addresses', () => {
    it('should have an entry for Armchain mainnet', () => {
      expect(V2_ROUTER_ADDRESSES[ChainId.ARMCHAIN]).toBeDefined()
    })

    it('should have an entry for Armchain testnet', () => {
      expect(V2_ROUTER_ADDRESSES[ChainId.ARMCHAIN_TESTNET]).toBeDefined()
    })
  })
})
