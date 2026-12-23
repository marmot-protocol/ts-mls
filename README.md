# ts-mls for Marmot

[LukaJCB/ts-mls](https://github.com/LukaJCB/ts-mls) is the authoritative source for the TS-MLS library, its [documentation](https://github.com/LukaJCB/ts-mls/tree/main/docs), and releases. This fork adds the features needed by the [Marmot protocol](https://github.com/marmot-protocol/marmot).

## Marmot features

All changes below are included in this fork’s `main` branch.

| Feature                                                                         | Marmot branch                           | Upstream status                                             |
| ------------------------------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| [Application data dictionary and update proposals](docs/21-app-data-updates.md) | [`feat/app-data-update`][app]           | [PR #547](https://github.com/LukaJCB/ts-mls/pull/547) open  |
| Public ratchet tree encoder and decoder                                         | [`feat/ratchet-tree-codec`][codec]      | Fork only                                                   |
| Welcome inspection before fetching an out-of-band tree                          | [`feat/inspect-welcome`][inspect]       | Fork only                                                   |
| OpenMLS reply to a TS-MLS-created group (suite `0x0020`)                        | [`test/pq-reverse-interop`][reverse]    | Builds on the opt-in PQ branch                              |
| Self-removal proposals committed by another group member                        | [`feat/self-remove`][remove]            | Fork only                                                   |
| Public `GroupContext` encoder                                                   | [`feat/group-context-encoder`][context] | Fork only                                                   |
| Authenticated `GroupInfo` when joining via a Welcome                            | [`feat/welcome-group-info`][welcome]    | Fork only                                                   |
| Public `leafToNodeIndex` helper                                                 | [`feat/leaf-to-node-index`][leaf]       | Fork only                                                   |
| Numeric cipher suite IDs for ReInit                                             | Upstream main                           | [PR #980](https://github.com/LukaJCB/ts-mls/pull/980) merged |
| Numeric cipher suite IDs for provider lookup                                    | `main`                                  | Fork only                                                   |
| [Opt-in post-quantum cipher suites (draft-08)](docs/marmot-pq.md)               | [`feat/opt-in-pq-suites`][pq]           | [PR #981](https://github.com/LukaJCB/ts-mls/pull/981) draft |
| Regression tests for zero-valued optional fields, including sender leaf 0       | [`test/optional-zero`][zero]            | Fix upstream, additional tests in this fork                 |

[app]: https://github.com/marmot-protocol/ts-mls/tree/feat/app-data-update
[remove]: https://github.com/marmot-protocol/ts-mls/tree/feat/self-remove
[context]: https://github.com/marmot-protocol/ts-mls/tree/feat/group-context-encoder
[welcome]: https://github.com/marmot-protocol/ts-mls/tree/feat/welcome-group-info
[leaf]: https://github.com/marmot-protocol/ts-mls/tree/feat/leaf-to-node-index
[pq]: https://github.com/marmot-protocol/ts-mls/tree/feat/opt-in-pq-suites
[zero]: https://github.com/marmot-protocol/ts-mls/tree/test/optional-zero
[codec]: https://github.com/marmot-protocol/ts-mls/tree/feat/ratchet-tree-codec
[inspect]: https://github.com/marmot-protocol/ts-mls/tree/feat/inspect-welcome
[reverse]: https://github.com/marmot-protocol/ts-mls/tree/test/pq-reverse-interop
