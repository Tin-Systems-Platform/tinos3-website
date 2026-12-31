export default function ProposalCard({
    id,
    title,
    description,
    milestone,
    status,
    githubUrl,
    proposer,
    onSelect
}) {
    return (
        <article className="proposal-card mb-4 rounded border p-4 shadow transition-shadow duration-300 hover:bg-gray-800 hover:shadow-lg">
            <button
                type="button"
                onClick={onSelect}
                aria-label={`View proposal ${id}: ${title}`}
                className="block w-full cursor-pointer text-left"
            >
                <h2>{id}: {title}</h2>
                <p>{description}</p>
                <div>
                    <span>Milestone: {milestone} </span>
                    <span>Status: {status}</span>
                </div>
                <p>Proposer: {proposer}</p>
            </button>
            <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
            >
                View GitHub issue
            </a>
        </article>
    );
}