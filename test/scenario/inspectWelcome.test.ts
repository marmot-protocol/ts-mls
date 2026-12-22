import {
  createCommit,
  createGroup,
  defaultCredentialTypes,
  defaultProposalTypes,
  generateKeyPackage,
  defaultCapabilities,
  encode,
  mlsExporter,
  pqCryptoProvider,
  ratchetTreeDecoder,
  ratchetTreeEncoder,
  inspectWelcome,
  joinGroup,
  unsafeTestingAuthenticationService,
} from "../../src/index.js"

async function invitation(ratchetTreeExtension: boolean, suiteId = 1) {
  const cipherSuite = await pqCryptoProvider.getCiphersuiteImpl(suiteId)
  const context = { cipherSuite, authService: unsafeTestingAuthenticationService }
  const member = (id: number) =>
    generateKeyPackage({
      credential: { credentialType: defaultCredentialTypes.basic, identity: new Uint8Array([id]) },
      cipherSuite,
      capabilities: { ...defaultCapabilities(), ciphersuites: [cipherSuite.id] },
    })
  const alice = await member(1)
  const bob = await member(2)
  const state = await createGroup({
    context,
    groupId: new Uint8Array([3]),
    keyPackage: alice.publicPackage,
    privateKeyPackage: alice.privatePackage,
  })
  const { welcome, newState } = await createCommit({
    context,
    state,
    ratchetTreeExtension,
    extraProposals: [{ proposalType: defaultProposalTypes.add, add: { keyPackage: bob.publicPackage } }],
  })
  if (!welcome) throw new Error("Expected Welcome")
  return {
    params: { context, welcome: welcome.welcome, keyPackage: bob.publicPackage, privateKeys: bob.privatePackage },
    newState,
  }
}

test.each([false, true])("inspects then joins with the same keys (inline tree %s)", async (inline) => {
  const { params, newState } = await invitation(inline)
  const keys = structuredClone(params.privateKeys)
  const result = await inspectWelcome(params)
  expect(result.hasRatchetTree).toBe(inline)
  expect(result.groupInfo.groupContext).toEqual(newState.groupContext)
  expect(result.exporterSecret).toEqual(newState.keySchedule.exporterSecret)
  expect(params.privateKeys).toEqual(keys)
  if (!inline) await expect(joinGroup({ ...params, ratchetTree: [] })).rejects.toThrow("signer")
  const joined = await joinGroup(inline ? params : { ...params, ratchetTree: newState.ratchetTree })
  expect(joined.keySchedule.exporterSecret).toEqual(result.exporterSecret)
})

test("rejects a mismatched suite and a corrupted Welcome", async () => {
  const { params } = await invitation(false)
  const welcome = { ...params.welcome, cipherSuite: 2 }
  await expect(inspectWelcome({ ...params, welcome })).rejects.toThrow("cipher suite mismatch")
  params.welcome.encryptedGroupInfo.fill(0)
  await expect(inspectWelcome(params)).rejects.toThrow()
})

test.each([0x0001, 0x0020])("joins with an out-of-band tree for suite %i", async (id) => {
  const { params, newState } = await invitation(false, id)
  const { exporterSecret, hasRatchetTree } = await inspectWelcome(params)
  expect(hasRatchetTree).toBe(false)
  const treeKey = (secret: Uint8Array) =>
    mlsExporter(secret, "marmot", new TextEncoder().encode("ratchet-tree-v1"), 32, params.context.cipherSuite)
  expect(await treeKey(exporterSecret)).toEqual(await treeKey(newState.keySchedule.exporterSecret))
  const bytes = encode(ratchetTreeEncoder, newState.ratchetTree)
  const decoded = ratchetTreeDecoder(bytes, 0)
  if (!decoded || decoded[1] !== bytes.length) throw new Error("Invalid standalone ratchet tree")
  const joined = await joinGroup({ ...params, ratchetTree: decoded[0] })
  expect(joined.keySchedule.epochAuthenticator).toEqual(newState.keySchedule.epochAuthenticator)
})
