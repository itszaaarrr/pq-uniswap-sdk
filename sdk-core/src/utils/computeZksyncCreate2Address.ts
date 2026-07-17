import { getAddress, concat, zeroPadValue, keccak256, toUtf8Bytes } from '@armchain-ethersv6/ethers'
import type { BytesLike } from '@armchain-ethersv6/ethers'

export function computeZksyncCreate2Address(
  sender: string,
  bytecodeHash: BytesLike,
  salt: BytesLike,
  input: BytesLike = '0x'
) {
  const prefix = keccak256(toUtf8Bytes('zksyncCreate2'))
  const inputHash = keccak256(input)
  const addressBytes = keccak256(concat([prefix, zeroPadValue(sender, 32), salt, bytecodeHash, inputHash])).slice(26)
  return getAddress(addressBytes)
}
