# Opting into draft post-quantum suites

`pqCryptoProvider` adds the eleven suites in [draft-ietf-mls-pq-ciphersuites-08](https://www.ietf.org/archive/id/draft-ietf-mls-pq-ciphersuites-08.html) to the default provider's suites. These wire IDs and algorithms may change. Agree on the draft version with your peers. Suites `0x0010`–`0x0017` use classical signatures and `0x0020`–`0x0022` use ML-DSA.

Install `@noble/post-quantum` and `@noble/hashes` for all draft suites. Add `@noble/curves` for P-256 or P-384 signatures and both `@hpke/chacha20poly1305` and `@noble/ciphers` for `0x0020`.

Draft IDs are absent from `defaultCapabilities()`. Include the selected ID explicitly when generating a KeyPackage and advertise only the suites your application supports.

```typescript
import { defaultCapabilities, generateKeyPackage, pqCiphersuites, pqCryptoProvider } from "ts-mls"

const id = pqCiphersuites.MLS_128_MLKEM768X25519_CHACHA20POLY1305_SHA384_MLDSA44
const cipherSuite = await pqCryptoProvider.getCiphersuiteImpl(id)
const keyPackage = await generateKeyPackage({
  cipherSuite,
  credential: { credentialType: 1, identity: new TextEncoder().encode("alice") },
  capabilities: { ...defaultCapabilities(), ciphersuites: [id] },
})
```
