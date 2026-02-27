import { formatCount } from '@/lib/formatters';
import { PLATFORM_LABELS } from '@/lib/constants';
import type { Song } from '@/types';

interface SongCardProps {
    song: Song;
    onPlay: (song: Song) => void;
    onArtistClick: (slug: string) => void;
}

export default function SongCard({ song, onPlay, onArtistClick }: SongCardProps) {
    return (
        <div className="song-card" onClick={() => onPlay(song)} id={`song-${song.id}`}>
            <div className="song-card__artwork">
                {song.cover_art_url ? (
                    <img src={song.cover_art_url} alt={song.title} loading="lazy" />
                ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                        🎵
                    </div>
                )}
                <div className="song-card__play-overlay">
                    <button className="song-card__play-btn" aria-label="Play">
                        <svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" /></svg>
                    </button>
                </div>
            </div>
            <div className="song-card__body">
                <div className="song-card__title">{song.title}</div>
                <div
                    className="song-card__artist"
                    onClick={(e) => {
                        e.stopPropagation();
                        if (song.artist_slug) onArtistClick(song.artist_slug);
                    }}
                >
                    {song.artist_name ?? 'Unknown Artist'}
                </div>
                <div className="song-card__meta">
                    {song.platform && (
                        <span className={`platform-badge platform-badge--${song.platform}`}>
                            {PLATFORM_LABELS[song.platform] ?? song.platform}
                        </span>
                    )}
                    {song.view_count != null && (
                        <span className="metric">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
                            {formatCount(song.view_count)}
                        </span>
                    )}
                    {song.like_count != null && (
                        <span className="metric">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                            {formatCount(song.like_count)}
                        </span>
                    )}
                    {song.tags?.map(tag => (
                        <span key={tag.id} className="tag-pill">{tag.name}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
