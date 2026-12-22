# TS-MLS features for Marmot

[LukaJCB/ts-mls](https://github.com/LukaJCB/ts-mls) is authoritative for the library, its API, documentation, and releases. This fork develops features needed by Marmot, proposes them upstream, and makes them available to downstream Marmot libraries while upstream work is pending. Keep the differences from upstream small. Do not version, tag, or publish TS-MLS from this fork.

## Upstream approval

**Ask the user for explicit approval before opening each upstream pull request, including drafts and replacements.** Show the proposed diff, target branch, test results, and any limitations first. Approval to implement, push to the fork, or integrate into Marmot does not authorize an upstream PR. Without approval, leave the branch ready for review.

## Feature workflow

1. Verify the remotes. `origin` is `marmot-protocol/ts-mls` and `upstream` is `LukaJCB/ts-mls`. Fetch both. Check the [feature list](README.md#marmot-features), upstream code, issues, and PRs for existing work before starting.
2. Reuse the feature's branch if it exists. For a new feature, branch from current `upstream/main` with `git switch --no-track -c feat/<name> upstream/main`. Use a separate worktree for concurrent changes. Keep each branch independently reviewable. Leave fork-specific documentation, integration tests spanning features, and unrelated Marmot changes on `origin/main`.
3. Follow upstream conventions and [contribution guidance](CONTRIBUTING.md). Keep protocol policy in downstream libraries. Include focused tests and documentation with the implementation. For wire-format changes, verify interoperability against independent vectors or another MLS implementation.
4. Install with `pnpm install --frozen-lockfile`. Run focused tests, regenerate the API report with `pnpm api:extract` when the public API changes, and run `pnpm verify` before proposing code upstream. Run `pnpm test:browser` for browser-facing changes. Report any checks skipped or failing.
5. Review `git diff upstream/main...HEAD` before pushing the feature branch to `origin`. Check for an existing PR before updating a published branch. A push to its source branch updates the PR. Preserve the personal fork's `gh/app-data-update` branch for [PR #547](https://github.com/LukaJCB/ts-mls/pull/547) until the user directs otherwise.

## Downstream integration

Combine tested features on this fork's `main`. Some feature branches were split out after their code landed on `main`. Check the existing implementation and integrate only missing changes. Test the combined behavior and update the README with the branch and verified upstream status.

Give downstream Marmot projects the tested `main` commit SHA, any required configuration, and compatibility notes. Once upstream ships equivalent support, verify it against Marmot's tests, recommend the upstream release to downstream projects, and retire redundant fork changes.
