import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import MiniPlayer from './MiniPlayer';
import { usePlayer } from '@/hooks/usePlayer';
import type { Song } from '@/types';
import { createContext, useContext } from 'react';

// Player context to share state across pages
interface PlayerContextValue {
    currentSong: Song | null;
    isPlaying: boolean;
    progress: number;
    play: (song: Song) => void;
    toggle: () => void;
}

const PlayerContext = createContext<PlayerContextValue>({
    currentSong: null,
    isPlaying: false,
    progress: 0,
    play: () => { },
    toggle: () => { },
});

export function usePlayerContext() {
    return useContext(PlayerContext);
}

export default function Layout() {
    const player = usePlayer();
    const navigate = useNavigate();

    const handleArtistClick = (slug: string) => {
        navigate(`/artist/${slug}`);
    };

    return (
        <PlayerContext.Provider value={{
            currentSong: player.currentSong,
            isPlaying: player.isPlaying,
            progress: player.progress,
            play: player.play,
            toggle: player.toggle,
        }}>
            <nav className="nav" id="main-nav">
                <NavLink to="/" className="nav__logo">
                    tunely
                </NavLink>
                <div className="nav__links">
                    <NavLink
                        to="/"
                        className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
                        end
                    >
                        Discover
                    </NavLink>
                    <NavLink
                        to="/league"
                        className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
                    >
                        League
                    </NavLink>
                </div>
            </nav>

            <main className="main">
                <Outlet />
            </main>

            <MiniPlayer
                currentSong={player.currentSong}
                isPlaying={player.isPlaying}
                progress={player.progress}
                onToggle={player.toggle}
                onArtistClick={handleArtistClick}
            />
        </PlayerContext.Provider>
    );
}
