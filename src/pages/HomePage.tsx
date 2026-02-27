import { useNavigate } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { usePlayerContext } from '@/components/Layout';
import SongCard from '@/components/SongCard';
import type { Song } from '@/types';

export default function HomePage() {
    const { data: songs, loading, error } = useApi<Song[]>('/songs');
    const navigate = useNavigate();
    const { play } = usePlayerContext();

    const handleArtistClick = (slug: string) => {
        navigate(`/artist/${slug}`);
    };

    return (
        <div className="container animate-in" id="home-page">
            {/* Hero section header */}
            <div className="section-header" style={{ marginTop: 'var(--space-8)' }}>
                <span className="section-header__icon">🔥</span>
                <h1 className="section-header__title">Viral AI Songs</h1>
                <span className="section-header__subtitle">Trending now</span>
            </div>

            {/* Loading skeleton */}
            {loading && (
                <div className="song-grid">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="song-card">
                            <div className="skeleton" style={{ aspectRatio: '1' }} />
                            <div className="song-card__body">
                                <div className="skeleton" style={{ height: '16px', width: '80%', marginBottom: '8px' }} />
                                <div className="skeleton" style={{ height: '14px', width: '50%' }} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Error state */}
            {error && (
                <div className="empty-state">
                    <div className="empty-state__icon">⚠️</div>
                    <div className="empty-state__title">Couldn't load songs</div>
                    <p>{error}</p>
                </div>
            )}

            {/* Song grid */}
            {songs && songs.length > 0 && (
                <div className="song-grid stagger-children">
                    {songs.map(song => (
                        <SongCard
                            key={song.id}
                            song={song}
                            onPlay={play}
                            onArtistClick={handleArtistClick}
                        />
                    ))}
                </div>
            )}

            {/* Empty state */}
            {songs && songs.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state__icon">🎶</div>
                    <div className="empty-state__title">No songs yet</div>
                    <p>More AI music coming soon. Stay tuned.</p>
                </div>
            )}

            {/* Sections */}
            {songs && songs.length > 0 && (
                <>
                    <div className="section-header">
                        <span className="section-header__icon">✨</span>
                        <h2 className="section-header__title">New AI Originals</h2>
                    </div>
                    <div className="song-grid stagger-children">
                        {songs
                            .filter(s => s.song_type === 'original')
                            .map(song => (
                                <SongCard
                                    key={`orig-${song.id}`}
                                    song={song}
                                    onPlay={play}
                                    onArtistClick={handleArtistClick}
                                />
                            ))}
                    </div>

                    {songs.some(s => s.song_type === 'cover') && (
                        <>
                            <div className="section-header">
                                <span className="section-header__icon">🎤</span>
                                <h2 className="section-header__title">Trending AI Covers</h2>
                            </div>
                            <div className="song-grid stagger-children">
                                {songs
                                    .filter(s => s.song_type === 'cover')
                                    .map(song => (
                                        <SongCard
                                            key={`cover-${song.id}`}
                                            song={song}
                                            onPlay={play}
                                            onArtistClick={handleArtistClick}
                                        />
                                    ))}
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}
