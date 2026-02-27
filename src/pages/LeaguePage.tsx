import { useNavigate } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { useVote } from '@/hooks/useVote';
import { usePlayerContext } from '@/components/Layout';
import { formatCount } from '@/lib/formatters';
import type { LeagueEntry, LeagueWeek, Song } from '@/types';

interface LeagueData {
    week: LeagueWeek;
    entries: LeagueEntry[];
}

export default function LeaguePage() {
    const { data, loading, error, refetch } = useApi<LeagueData>('/league');
    const { remaining, castVote, hasVoted, loading: voteLoading } = useVote();
    const { play } = usePlayerContext();
    const navigate = useNavigate();

    const handleVote = async (entryId: string) => {
        const success = await castVote(entryId);
        if (success) {
            refetch();
        }
    };

    const handlePlayEntry = (entry: LeagueEntry) => {
        // Construct a minimal Song object for the player
        const song: Song = {
            id: entry.song_id,
            title: entry.song_title ?? 'Unknown',
            artist_id: '',
            song_type: 'original',
            preview_policy: 'link',
            preview_url: null,
            source_url: entry.source_url ?? '',
            cover_art_url: entry.cover_art_url ?? null,
            trending_score: 0,
            content_status: 'active',
            created_at: '',
            artist_name: entry.artist_name,
            artist_slug: entry.artist_slug,
        };
        play(song);
    };

    if (loading) {
        return (
            <div className="container">
                <div className="league-header">
                    <div className="skeleton" style={{ height: 16, width: 120, margin: '0 auto 8px' }} />
                    <div className="skeleton" style={{ height: 36, width: 300, margin: '0 auto 12px' }} />
                    <div className="skeleton" style={{ height: 16, width: 200, margin: '0 auto' }} />
                </div>
                <div className="league-list">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="league-entry">
                            <div className="skeleton" style={{ width: 48, height: 40 }} />
                            <div className="skeleton" style={{ width: 56, height: 56, borderRadius: 10 }} />
                            <div style={{ flex: 1 }}>
                                <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 6 }} />
                                <div className="skeleton" style={{ height: 14, width: '40%' }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="container">
                <div className="empty-state">
                    <div className="empty-state__icon">🏆</div>
                    <div className="empty-state__title">No active league</div>
                    <p>{error ?? 'Check back soon for the weekly Top 10.'}</p>
                </div>
            </div>
        );
    }

    const { week, entries } = data;

    return (
        <div className="container animate-in" id="league-page">
            <div className="league-header">
                <div className="league-header__week">{week.week_label}</div>
                <h1 className="league-header__title">🏆 Weekly Top 10</h1>
                <p className="league-header__subtitle">
                    Vote for your favorite AI songs. {remaining} vote{remaining !== 1 ? 's' : ''} remaining today.
                </p>
            </div>

            <div className="league-list stagger-children">
                {entries.map(entry => {
                    const isTop1 = entry.rank === 1;
                    const isTop3 = entry.rank <= 3;
                    const voted = hasVoted(entry.id);

                    return (
                        <div
                            key={entry.id}
                            className={`league-entry ${isTop1 ? 'league-entry--top1' : ''} ${isTop3 && !isTop1 ? 'league-entry--top3' : ''}`}
                            id={`league-entry-${entry.rank}`}
                        >
                            <div className="league-entry__rank">#{entry.rank}</div>

                            <div
                                className="league-entry__artwork"
                                onClick={() => handlePlayEntry(entry)}
                                style={{ cursor: 'pointer' }}
                            >
                                {entry.cover_art_url ? (
                                    <img src={entry.cover_art_url} alt={entry.song_title ?? ''} />
                                ) : (
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                                        🎵
                                    </div>
                                )}
                            </div>

                            <div className="league-entry__info">
                                <div className="league-entry__title">{entry.song_title}</div>
                                <div
                                    className="league-entry__artist"
                                    onClick={() => entry.artist_slug && navigate(`/artist/${entry.artist_slug}`)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {entry.artist_name}
                                </div>
                            </div>

                            <div className="league-entry__votes">
                                <span>{formatCount(entry.vote_count)}</span> votes
                            </div>

                            <button
                                className={`btn-vote ${voted ? 'btn-vote--voted' : ''}`}
                                onClick={() => handleVote(entry.id)}
                                disabled={voted || remaining <= 0 || voteLoading}
                                id={`vote-btn-${entry.rank}`}
                            >
                                {voted ? '✓ Voted' : '♡ Vote'}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="votes-remaining" id="votes-remaining">
                <span>{remaining}</span> vote{remaining !== 1 ? 's' : ''} remaining today
            </div>
        </div>
    );
}
