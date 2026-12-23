import { credentialEquals } from "./credential.js"
import { KeyPackage } from "./keyPackage.js"
import { LeafNode } from "./leafNode.js"
import { constantTimeEqual } from "./util/constantTimeCompare.js"

/** @public */
export interface KeyPackageEqualityConfig {
  compareKeyPackages(a: KeyPackage, b: KeyPackage): boolean
  compareKeyPackageToLeafNode(a: KeyPackage, b: LeafNode): boolean
}

function compareKeyPackages(a: KeyPackage, b: KeyPackage): boolean {
  return constantTimeEqual(a.leafNode.signaturePublicKey, b.leafNode.signaturePublicKey)
}

/** @public */
export const defaultKeyPackageEqualityConfig: KeyPackageEqualityConfig = {
  compareKeyPackages,
  compareKeyPackageToLeafNode(a, b) {
    if (constantTimeEqual(a.leafNode.signaturePublicKey, b.signaturePublicKey)) return true
    return credentialEquals(a.leafNode.credential, b.credential)
  },
}

/**
 * Identifies clients by leaf signature public key alone. Use this when multiple
 * devices share a credential and each device has its own signature key.
 *
 * @public
 */
export const signatureKeyEqualityConfig: KeyPackageEqualityConfig = {
  compareKeyPackages,
  compareKeyPackageToLeafNode(a, b) {
    return constantTimeEqual(a.leafNode.signaturePublicKey, b.signaturePublicKey)
  },
}
