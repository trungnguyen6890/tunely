import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import type { VoteStatus } from '@/types';
import { VOTE_LIMIT_PER_DAY } from '@/lib/constants';

export function useVote() {
    const [remaining, setRemaining] = useState(VOTE_LIMIT_PER_DAY);
    const [votedEntryIds, setVotedEntryIds] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);

    // Load initial vote status
    useEffect(() => {
        apiFetch<VoteStatus>('/vote/remaining').then(res => {
            if ('data' in res && res.data) {
                setRemaining(res.data.remaining);
                setVotedEntryIds(new Set(res.data.voted_entry_ids));
            }
        });
    }, []);

    const castVote = useCallback(async (leagueEntryId: string) => {
        if (remaining <= 0) return false;
        if (votedEntryIds.has(leagueEntryId)) return false;

        setLoading(true);
        try {
            const res = await apiFetch<{ remaining: number }>('/vote', {
                method: 'POST',
                body: { league_entry_id: leagueEntryId },
            });

            if ('data' in res && res.data) {
                setRemaining(res.data.remaining);
                setVotedEntryIds(prev => new Set([...prev, leagueEntryId]));
                return true;
            }
            return false;
        } finally {
            setLoading(false);
        }
    }, [remaining, votedEntryIds]);

    const hasVoted = useCallback(
        (entryId: string) => votedEntryIds.has(entryId),
        [votedEntryIds]
    );

    return { remaining, loading, castVote, hasVoted };
}
