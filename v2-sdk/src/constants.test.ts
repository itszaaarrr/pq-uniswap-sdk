import { INIT_CODE_HASH, FACTORY_ADDRESS_MAP } from './constants'

describe('constants', () => {
  describe('INIT_CODE_HASH', () => {
    // TODO: Once Armchain contracts are deployed, add a test to verify INIT_CODE_HASH
    // matches the actual keccak256 hash of the V2 Pair bytecode.
    it('should be defined', () => {
      expect(INIT_CODE_HASH).toBeDefined()
    })
  })

  describe('FACTORY_ADDRESS_MAP', () => {
    it('should have Armchain entries', () => {
      expect(Object.keys(FACTORY_ADDRESS_MAP).length).toBeGreaterThan(0)
    })
  })
})
