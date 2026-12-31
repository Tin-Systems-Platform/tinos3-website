import { PageFrame, PageHeading } from "@/components/PageFrame";
import ProposalBrowser from "@/components/ProposalBrowser";
import { proposals } from "@/lib/proposals";

export default async function ProposalsPage({ searchParams }) {
    const query = await searchParams;
    const requestedProposalId = typeof query.proposal === "string" ? query.proposal : null;
    const initialProposalId = proposals.some((proposal) => proposal.id === requestedProposalId)
        ? requestedProposalId
        : null;

    return (
        <PageFrame>
          <PageHeading eyebrow="Project direction" title="Approved proposals" description="Explore the ideas and planned changes shaping Tinos3." />
          <ProposalBrowser proposals={proposals} initialProposalId={initialProposalId} />
        </PageFrame>
    );
}
