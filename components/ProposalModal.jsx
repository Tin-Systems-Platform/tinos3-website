'use client';

import { useEffect, useRef } from 'react';

export default function ProposalModal({ proposal, closing, onClose }) {
    const closeButtonRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        function handleKeyDown(event) {
            if (event.key === 'Escape') onCloseRef.current();
        }

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div
            className={`proposal-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 ${closing ? 'proposal-modal-backdrop-closing' : ''}`}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="proposal-modal-title"
                className={`proposal-modal-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-zinc-700 bg-zinc-900 p-6 text-white shadow-2xl sm:p-8 ${closing ? 'proposal-modal-panel-closing' : ''}`}
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close proposal"
                    className="absolute right-4 top-4 rounded-lg p-2 text-2xl leading-none text-zinc-300 transition hover:bg-zinc-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                    X
                </button>

                <p className="mb-2 pr-12 font-mono text-sm font-semibold text-cyan-200">{proposal.id}</p>
                <h2 id="proposal-modal-title" className="mb-5 pr-12 text-2xl font-bold sm:text-3xl">
                    {proposal.title}
                </h2>
                <p className="mb-6 whitespace-pre-wrap text-zinc-300">{proposal.description}</p>

                <dl className="grid gap-4 border-t border-zinc-700 pt-5 sm:grid-cols-2">
                    <div>
                        <dt className="text-sm text-zinc-400">Proposer</dt>
                        <dd className="mt-1">{proposal.proposer}</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-zinc-400">Milestone</dt>
                        <dd className="mt-1">{proposal.milestone}</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-zinc-400">Status</dt>
                        <dd className="mt-1">{proposal.status}</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-zinc-400">GitHub issue</dt>
                        <dd className="mt-1">
                            <a
                                href={proposal.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                            >
                                View linked issue
                            </a>
                        </dd>
                    </div>
                </dl>
            </section>
        </div>
    );
}
