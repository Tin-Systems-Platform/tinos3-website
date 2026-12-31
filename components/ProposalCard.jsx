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
        <article className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition duration-300 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900">
            <button
                type="button"
                onClick={onSelect}
                aria-label={`View proposal ${id}: ${title}`}
                className="block w-full cursor-pointer text-left"
            >
                <p className="font-mono text-xs font-semibold text-cyan-200">{id}</p>
                <h2 className="mt-2 text-lg font-bold leading-snug text-white">{title}</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">{description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md border border-zinc-700 bg-zinc-950/70 px-2 py-1 text-zinc-300">Milestone: {milestone}</span>
                    <span className="rounded-md border border-lime-300/20 bg-lime-300/[0.06] px-2 py-1 text-lime-200">{status}</span>
                </div>
                <p className="mt-4 text-xs text-zinc-500">Proposed by {proposer}</p>
            </button>
            <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-bold text-cyan-200 underline-offset-4 hover:underline"
            >
                View GitHub issue
            </a>
        </article>
    );
}
