import type { Song } from '@/types';

interface MiniPlayerProps {
    currentSong: Song | null;
    isPlaying: boolean;
    progress: number;
    onToggle: () => void;
    onArtistClick: (slug: string) => void;
}

export default function MiniPlayer({
    currentSong,
    isPlaying,
    progress,
    onToggle,
    onArtistClick,
}: MiniPlayerProps) {
    return (
        <div className={`mini-player ${currentSong ? 'mini-player--visible' : ''}`} id="mini-player">
            <div className="mini-player__progress">
                <div
                    className="mini-player__progress-bar"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="mini-player__artwork">
                {currentSong?.cover_art_url ? (
                    <img src={currentSong.cover_art_url} alt={currentSong.title} />
                ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                        🎵
                    </div>
                )}
            </div>

            <div className="mini-player__info">
                <div className="mini-player__title">{currentSong?.title}</div>
                <div
                    className="mini-player__artist"
                    onClick={() => {
                        if (currentSong?.artist_slug) onArtistClick(currentSong.artist_slug);
                    }}
                    style={{ cursor: 'pointer' }}
                >
                    {currentSong?.artist_name ?? 'Unknown Artist'}
                </div>
            </div>

            <div className="mini-player__controls">
                <button
                    className="mini-player__btn mini-player__btn--play"
                    onClick={onToggle}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    id="player-toggle"
                >
                    {isPlaying ? (
                        <svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                    ) : (
                        <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" /></svg>
                    )}
                </button>

                {currentSong?.source_url && (
                    <a
                        href={currentSong.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mini-player__btn"
                        title="Open source"
                        style={{ fontSize: '0.75rem', opacity: 0.6 }}
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" /></svg>
                    </a>
                )}
            </div>
        </div>
    );
}
