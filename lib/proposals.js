export const proposals = [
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

export function getProposalForIssue(issueNumber) {
    return proposals.find((proposal) => {
        if (!["Approved", "In Progress"].includes(proposal.status)) return false;

        const proposalIssueNumber = proposal.githubUrl.match(/\/issues\/(\d+)(?:$|[?#])/);
        return proposalIssueNumber?.[1] === String(issueNumber);
    });
}
