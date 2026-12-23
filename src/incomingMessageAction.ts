import { ProposalWithSender } from "./unappliedProposals.js"
import type { LeafIndex } from "./treemath.js"

/** @public */
export type IncomingMessageAction = "accept" | "reject"

/**
 * A proposal resolved from an incoming Commit.
 *
 * @public
 */
export interface CommitProposal extends ProposalWithSender {
  /** A reference retains the original sender. A value is attributed to the committer. */
  source: "reference" | "value"
}

/** @public */
export type IncomingMessageCallback = (
  incoming:
    | { kind: "commit"; senderLeafIndex: LeafIndex | undefined; proposals: CommitProposal[] }
    | { kind: "proposal"; proposal: ProposalWithSender },
) => IncomingMessageAction

/** @public */
export const acceptAll: IncomingMessageCallback = () => "accept"
