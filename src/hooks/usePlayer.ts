import { useState, useCallback, useRef } from 'react';
import type { Song, PlayerState } from '@/types';

export function usePlayer() {
    const [state, setState] = useState<PlayerState>({
        currentSong: null,
        isPlaying: false,
        progress: 0,
    });
    const progressRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

    const play = useCallback((song: Song) => {
        // Clear any existing progress simulation
        if (progressRef.current) {
            clearInterval(progressRef.current);
        }

        setState({
            currentSong: song,
            isPlaying: true,
            progress: 0,
        });

        // Simulate progress for demo purposes
        progressRef.current = setInterval(() => {
            setState(prev => {
                if (prev.progress >= 100) {
                    if (progressRef.current) clearInterval(progressRef.current);
                    return { ...prev, isPlaying: false, progress: 100 };
                }
                return { ...prev, progress: prev.progress + 0.5 };
            });
        }, 1000);
    }, []);

    const pause = useCallback(() => {
        if (progressRef.current) {
            clearInterval(progressRef.current);
        }
        setState(prev => ({ ...prev, isPlaying: false }));
    }, []);

    const resume = useCallback(() => {
        setState(prev => ({ ...prev, isPlaying: true }));
        progressRef.current = setInterval(() => {
            setState(prev => {
                if (prev.progress >= 100) {
                    if (progressRef.current) clearInterval(progressRef.current);
                    return { ...prev, isPlaying: false, progress: 100 };
                }
                return { ...prev, progress: prev.progress + 0.5 };
            });
        }, 1000);
    }, []);

    const toggle = useCallback(() => {
        if (state.isPlaying) {
            pause();
        } else if (state.currentSong) {
            resume();
        }
    }, [state.isPlaying, state.currentSong, pause, resume]);

    return { ...state, play, pause, resume, toggle };
}
