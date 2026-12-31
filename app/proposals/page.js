import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProposalBrowser from "@/components/ProposalBrowser";
import { proposals } from "@/lib/proposals";

export default async function ProposalsPage({ searchParams }) {
    const query = await searchParams;
    const requestedProposalId = typeof query.proposal === "string" ? query.proposal : null;
    const initialProposalId = proposals.some((proposal) => proposal.id === requestedProposalId)
        ? requestedProposalId
        : null;

    return (
        <>
        <Header />

        <main className="prose prose-invert max-w-none mx-auto pt-24 pb-8">
            <h1>Approved Proposals</h1>

            <ProposalBrowser proposals={proposals} initialProposalId={initialProposalId} />
        </main>

        <Footer />
        </>
    );
}