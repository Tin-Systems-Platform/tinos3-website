'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProposalCard from '@/components/ProposalCard';
import ProposalModal from '@/components/ProposalModal';

export default function ProposalBrowser({ proposals, initialProposalId = null }) {
    const router = useRouter();
    const [selectedProposal, setSelectedProposal] = useState(
        () => proposals.find((proposal) => proposal.id === initialProposalId) ?? null
    );
    const [closing, setClosing] = useState(false);
    const closeTimer = useRef(null);
    const opener = useRef(null);

    useEffect(() => () => window.clearTimeout(closeTimer.current), []);

    function openProposal(proposal) {
        window.clearTimeout(closeTimer.current);
        opener.current = document.activeElement;
        setClosing(false);
        setSelectedProposal(proposal);
    }

    function closeProposal() {
        if (closing) return;

        setClosing(true);
        closeTimer.current = window.setTimeout(() => {
            setSelectedProposal(null);
            setClosing(false);
            if (initialProposalId) router.replace('/proposals', { scroll: false });
            opener.current?.focus?.();
        }, 170);
    }

    return (
        <>
            <div className="grid grid-cols-1 gap-6 not-prose md:grid-cols-2 lg:grid-cols-3">
                {proposals.map((proposal) => (
                    <ProposalCard
                        key={proposal.id}
                        {...proposal}
                        onSelect={() => openProposal(proposal)}
                    />
                ))}
            </div>
            {selectedProposal && (
                <ProposalModal
                    proposal={selectedProposal}
                    closing={closing}
                    onClose={closeProposal}
                />
            )}
        </>
    );
}
