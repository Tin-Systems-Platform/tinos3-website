export default function ProposalCard({
    id,
    title,
    description,
    milestone,
    status,
    githubUrl,
    proposer
}) {
    return (
        <div className="proposal-card border p-4 rounded shadow mb-4 hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:bg-gray-800 w-90">
            <h2>{id}: {title}</h2>

            <p>{description}</p>

            <div>
                <span>Milestone: {milestone} </span>
                <span>Status: {status}</span>
            </div>

            <p>Proposer: {proposer}</p>

            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                View proposal
            </a>
        </div>
    );
}