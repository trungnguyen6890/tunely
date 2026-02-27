import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { usePlayerContext } from '@/components/Layout';
import { apiFetch } from '@/lib/api';
import SongCard from '@/components/SongCard';
import { formatCount } from '@/lib/formatters';
import { useState, useEffect, useCallback } from 'react';
import type { Artist, Song } from '@/types';

interface ArtistDetail {
    artist: Artist;
    songs: Song[];
}

export default function ArtistPage() {
    const { slug } = useParams<{ slug: string }>();
    const { data, loading, error } = useApi<ArtistDetail>(`/artists/${slug}`);
    const { play } = usePlayerContext();
    const navigate = useNavigate();
    const [isFollowing, setIsFollowing] = useState(false);
    const [activeTab, setActiveTab] = useState<'originals' | 'covers' | 'about'>('originals');

    // Check follow status
    useEffect(() => {
        if (data?.artist.id) {
            apiFetch<{ following: boolean }>(`/follow/status?artist_id=${data.artist.id}`).then(res => {
                if ('data' in res && res.data) {
                    setIsFollowing(res.data.following);
                }
            });
        }
    }, [data?.artist.id]);

    const handleFollow = useCallback(async () => {
        if (!data?.artist.id) return;
        const res = await apiFetch<{ following: boolean }>('/follow', {
            method: 'POST',
            body: { artist_id: data.artist.id },
        });
        if ('data' in res && res.data) {
            setIsFollowing(res.data.following);
        }
    }, [data?.artist.id]);

    if (loading) {
        return (
            <div className="container">
                <div className="artist-hero">
                    <div className="artist-hero__avatar skeleton" />
                    <div className="artist-hero__info">
                        <div className="skeleton" style={{ height: 20, width: 100, marginBottom: 12 }} />
                        <div className="skeleton" style={{ height: 48, width: 300, marginBottom: 12 }} />
                        <div className="skeleton" style={{ height: 16, width: 400 }} />
                    </div>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="container">
                <div className="empty-state">
                    <div className="empty-state__icon">😕</div>
                    <div className="empty-state__title">Artist not found</div>
                    <p>{error ?? "The artist you're looking for doesn't exist."}</p>
                </div>
            </div>
        );
    }

    const { artist, songs } = data;
    const originals = songs.filter(s => s.song_type === 'original');
    const covers = songs.filter(s => s.song_type === 'cover');

    const displayedSongs = activeTab === 'originals' ? originals : activeTab === 'covers' ? covers : [];

    return (
        <div className="container animate-in" id="artist-page">
            {/* Hero Section */}
            <div className="artist-hero">
                <div className="artist-hero__avatar">
                    {artist.avatar_url ? (
                        <img src={artist.avatar_url} alt={artist.name} />
                    ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', background: 'var(--color-bg-tertiary)' }}>
                            🎤
                        </div>
                    )}
                </div>
                <div className="artist-hero__info">
                    {artist.archetype && (
                        <div className="artist-hero__archetype">{artist.archetype}</div>
                    )}
                    <h1 className="artist-hero__name">{artist.name}</h1>
                    {artist.lore && <p className="artist-hero__lore">{artist.lore}</p>}

                    <div className="artist-hero__stats">
                        <div className="artist-stat">
                            <span className="artist-stat__value">{formatCount(artist.follower_count)}</span>
                            <span className="artist-stat__label">Followers</span>
                        </div>
                        <div className="artist-stat">
                            <span className="artist-stat__value">{songs.length}</span>
                            <span className="artist-stat__label">Tracks</span>
                        </div>
                    </div>

                    <button
                        className={`btn-follow ${isFollowing ? 'btn-follow--active' : ''}`}
                        onClick={handleFollow}
                        style={{ marginTop: 'var(--space-5)' }}
                        id="follow-btn"
                    >
                        {isFollowing ? '✓ Following' : '+ Follow'}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'originals' ? 'tab--active' : ''}`}
                    onClick={() => setActiveTab('originals')}
                >
                    Originals ({originals.length})
                </button>
                <button
                    className={`tab ${activeTab === 'covers' ? 'tab--active' : ''}`}
                    onClick={() => setActiveTab('covers')}
                >
                    Covers ({covers.length})
                </button>
                <button
                    className={`tab ${activeTab === 'about' ? 'tab--active' : ''}`}
                    onClick={() => setActiveTab('about')}
                >
                    About
                </button>
            </div>

            {/* Tab content */}
            {activeTab === 'about' ? (
                <div className="animate-in" style={{ maxWidth: 600 }}>
                    <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
                        {artist.lore ?? `${artist.name} is an AI-generated music artist on Tunely.`}
                    </p>
                    {artist.archetype && (
                        <div style={{ marginTop: 'var(--space-4)' }}>
                            <span className="tag-pill tag-pill--purple">{artist.archetype}</span>
                        </div>
                    )}
                </div>
            ) : displayedSongs.length > 0 ? (
                <div className="song-grid stagger-children">
                    {displayedSongs.map(song => (
                        <SongCard
                            key={song.id}
                            song={song}
                            onPlay={play}
                            onArtistClick={(s) => navigate(`/artist/${s}`)}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-state__icon">🎵</div>
                    <div className="empty-state__title">No {activeTab} yet</div>
                </div>
            )}
        </div>
    );
}
