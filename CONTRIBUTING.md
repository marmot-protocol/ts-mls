# Contributing TS-MLS features for Marmot

[LukaJCB/ts-mls](https://github.com/LukaJCB/ts-mls) is the authoritative source for TS-MLS, its API, documentation, and releases. This fork develops features that Marmot libraries need and prepares them for upstream review. For general TS-MLS contributions, follow the [upstream contribution guide](https://github.com/LukaJCB/ts-mls/blob/main/CONTRIBUTING.md).

## Find or start a feature

Check the [Marmot feature list](README.md#marmot-features), upstream code, issues, and pull requests for existing work. Reuse the dedicated feature branch when one exists.

For a fresh checkout, use the pnpm version specified in `package.json` and configure both remotes.

```sh
git clone https://github.com/marmot-protocol/ts-mls.git
cd ts-mls
git remote add upstream https://github.com/LukaJCB/ts-mls.git
git fetch upstream
```

Start each new feature from `upstream/main` so it can be reviewed independently. Replace `feat/example` with a descriptive branch name.

```sh
git fetch origin
git fetch upstream
git switch --no-track -c feat/example upstream/main
pnpm install --frozen-lockfile
```

Keep the library change reusable. Put Marmot-specific policy in the downstream library that needs it. Reserve this fork’s `main` for combining features, testing their interactions, and documenting the fork.

## Verify the change

- Follow [upstream conventions](https://github.com/LukaJCB/ts-mls/blob/main/CONTRIBUTING.md). Include focused tests and documentation on the feature branch.
- For wire-format changes, check interoperability against independent test vectors or another MLS implementation.
- If the public API changes, run `pnpm api:extract` and review the generated API report.
- Run `pnpm verify`. For browser-facing changes, install browsers with `pnpm playwright:install` and run `pnpm test:browser`.

## Coordinate upstream review

Review the committed changes with `git diff upstream/main...HEAD`. Before pushing to an existing branch, check whether it is the source of an open PR. Pushing to that branch updates the PR.

**Get explicit approval from the Marmot project owner before opening any upstream PR on behalf of this fork, including a draft or replacement.** Share the proposed diff, target branch, test results, skipped checks, and known limitations. Approval to push a feature branch or integrate it into Marmot does not authorize an upstream PR.

## Use the feature downstream

Integrate tested changes into this fork’s `main` and verify the combined behavior. Some features were split into branches after landing on `main`, so check what is already present before applying changes. Update the README with the feature branch and verified upstream status.

Give downstream Marmot projects the tested commit SHA, configuration requirements, and compatibility notes. When an upstream release includes equivalent support, verify it against Marmot’s tests, switch downstream projects to that release, and retire the redundant fork changes.

TS-MLS releases come from upstream. Do not bump the library version, create release tags, or publish packages from this fork.
