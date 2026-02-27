// ============================================
// Tunely — Shared Type Definitions
// ============================================

export interface Artist {
    id: string;
    name: string;
    slug: string;
    avatar_url: string | null;
    archetype: string | null;
    lore: string | null;
    follower_count: number;
    created_at: string;
}

export interface Song {
    id: string;
    title: string;
    artist_id: string;
    song_type: 'original' | 'cover';
    preview_policy: 'embed' | 'link' | 'none';
    preview_url: string | null;
    source_url: string;
    cover_art_url: string | null;
    trending_score: number;
    content_status: 'pending' | 'active' | 'hidden';
    created_at: string;
    // Joined fields
    artist_name?: string;
    artist_slug?: string;
    artist_avatar_url?: string | null;
    platform?: string;
    view_count?: number;
    like_count?: number;
    tags?: Tag[];
}

export interface SongSource {
    id: string;
    song_id: string;
    platform: 'youtube' | 'tiktok' | 'soundcloud';
    platform_item_id: string;
    view_count: number;
    like_count: number;
    published_at: string | null;
    fetched_at: string;
}

export interface Tag {
    id: string;
    name: string;
    slug: string;
}

export interface LeagueWeek {
    id: string;
    week_label: string;
    start_date: string;
    end_date: string;
    status: 'active' | 'closed';
    created_at: string;
}

export interface LeagueEntry {
    id: string;
    league_week_id: string;
    song_id: string;
    rank: number;
    vote_count: number;
    // Joined fields
    song_title?: string;
    artist_name?: string;
    artist_slug?: string;
    cover_art_url?: string | null;
    source_url?: string;
    platform?: string;
}

export interface Vote {
    id: string;
    user_id: string;
    league_entry_id: string;
    created_at: string;
}

export interface VoteStatus {
    remaining: number;
    voted_entry_ids: string[];
}

// API response wrappers
export interface ApiResponse<T> {
    data: T;
    error?: never;
}

export interface ApiError {
    data?: never;
    error: string;
    remaining?: number;
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

// Player state
export interface PlayerState {
    currentSong: Song | null;
    isPlaying: boolean;
    progress: number;
}
