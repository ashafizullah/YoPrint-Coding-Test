import type { Anime, AnimeCharacter, AnimeRecommendation } from './anime.types';

// Generic API Response
export interface ApiResponse<T> {
  data: T;
}

// Paginated API Response
export interface PaginatedApiResponse<T> {
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
  data: T[];
}

// Search Response
export type AnimeSearchResponse = PaginatedApiResponse<Anime>;

// Single Anime Response
export type AnimeDetailResponse = ApiResponse<Anime>;

// Characters Response
export type AnimeCharactersResponse = ApiResponse<AnimeCharacter[]>;

// Recommendations Response
export type AnimeRecommendationsResponse = ApiResponse<AnimeRecommendation[]>;

// API Error
export interface ApiError {
  status: number;
  type: string;
  message: string;
  error: string;
}

// Request Status
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
