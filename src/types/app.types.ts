// App-specific types

export type ThemeMode = 'light' | 'dark';

export type AnimeType = 'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music' | '';

export type AnimeStatus = 'airing' | 'complete' | 'upcoming' | '';

export type AnimeRating = 'g' | 'pg' | 'pg13' | 'r17' | 'r' | 'rx' | '';

export type SortOption =
  | 'title'
  | 'start_date'
  | 'end_date'
  | 'score'
  | 'scored_by'
  | 'rank'
  | 'popularity'
  | 'members'
  | 'favorites';

export type SortOrder = 'asc' | 'desc';

export interface SearchFilters {
  type: AnimeType;
  status: AnimeStatus;
  rating: AnimeRating;
  genres: number[];
  minScore: number | null;
  maxScore: number | null;
}

export interface SearchParams {
  query: string;
  page: number;
  filters: SearchFilters;
  sort: SortOption | null;
  order: SortOrder;
}

export interface Favorite {
  mal_id: number;
  title: string;
  image_url: string;
  addedAt: number;
}

export interface SearchHistory {
  query: string;
  timestamp: number;
}

// Genre list based on Jikan API
export interface Genre {
  mal_id: number;
  name: string;
  type: 'anime' | 'manga';
}

export const ANIME_TYPES: { value: AnimeType; label: string }[] = [
  { value: '', label: 'All Types' },
  { value: 'tv', label: 'TV' },
  { value: 'movie', label: 'Movie' },
  { value: 'ova', label: 'OVA' },
  { value: 'special', label: 'Special' },
  { value: 'ona', label: 'ONA' },
  { value: 'music', label: 'Music' },
];

export const ANIME_STATUSES: { value: AnimeStatus; label: string }[] = [
  { value: '', label: 'All Status' },
  { value: 'airing', label: 'Currently Airing' },
  { value: 'complete', label: 'Completed' },
  { value: 'upcoming', label: 'Upcoming' },
];

export const ANIME_RATINGS: { value: AnimeRating; label: string }[] = [
  { value: '', label: 'All Ratings' },
  { value: 'g', label: 'G - All Ages' },
  { value: 'pg', label: 'PG - Children' },
  { value: 'pg13', label: 'PG-13 - Teens 13+' },
  { value: 'r17', label: 'R - 17+' },
  { value: 'r', label: 'R+ - Mild Nudity' },
  { value: 'rx', label: 'Rx - Hentai' },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'title', label: 'Title' },
  { value: 'start_date', label: 'Start Date' },
  { value: 'end_date', label: 'End Date' },
  { value: 'score', label: 'Score' },
  { value: 'scored_by', label: 'Scored By' },
  { value: 'rank', label: 'Rank' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'members', label: 'Members' },
  { value: 'favorites', label: 'Favorites' },
];

// Common Anime Genres
export const COMMON_GENRES: Genre[] = [
  { mal_id: 1, name: 'Action', type: 'anime' },
  { mal_id: 2, name: 'Adventure', type: 'anime' },
  { mal_id: 4, name: 'Comedy', type: 'anime' },
  { mal_id: 8, name: 'Drama', type: 'anime' },
  { mal_id: 10, name: 'Fantasy', type: 'anime' },
  { mal_id: 14, name: 'Horror', type: 'anime' },
  { mal_id: 7, name: 'Mystery', type: 'anime' },
  { mal_id: 22, name: 'Romance', type: 'anime' },
  { mal_id: 24, name: 'Sci-Fi', type: 'anime' },
  { mal_id: 36, name: 'Slice of Life', type: 'anime' },
  { mal_id: 30, name: 'Sports', type: 'anime' },
  { mal_id: 37, name: 'Supernatural', type: 'anime' },
  { mal_id: 41, name: 'Thriller', type: 'anime' },
];
