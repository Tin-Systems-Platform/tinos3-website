import ProposalCard from "@/components/ProposalCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProposalsPage() {
    const proposals = [
        {
            id: "TINOS-1",
            title: "User Management",
            description: "Introduce a user management system.",
            milestone: "Tinos3 0.3",
            status: "Approved",
            githubUrl: "https://github.com/Tin-Systems-Platform/Tinos3/issues/70",
            proposer: "randomusert"
        },
        {
            id: "TINOS-2",
            title: "UI Architecture Rewrite",
            description: "Rewrite the UI architecture using Aura.UI.",
            milestone: "Tinos3 0.3",
            status: "In Progress",
            githubUrl: "https://github.com/Tin-Systems-Platform/Tinos3/issues/77",
            proposer: "randomusert"
        }
    ];

    return (
        <>
        <Header />

        <main className="prose prose-invert max-w-none mx-auto pt-24 pb-8">
            <h1>Approved Proposals</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
                {proposals.map(proposal => (
                    <ProposalCard
                        key={proposal.id}
                        {...proposal}
                    />
                 ))}
             </div>
        </main>

        <Footer />
        </>
    );
}