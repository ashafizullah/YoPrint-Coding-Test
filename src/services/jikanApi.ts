import axios from 'axios';
import type { AxiosError } from 'axios';
import type {
  AnimeSearchResponse,
  AnimeDetailResponse,
  AnimeCharactersResponse,
  AnimeRecommendationsResponse,
} from '../types';

const BASE_URL = 'https://api.jikan.moe/v4';

// Create axios instance with default config
const jikanApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging and error handling
jikanApi.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
jikanApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;

      if (status === 429) {
        // Rate limit exceeded
        console.error('Rate limit exceeded. Please wait before making more requests.');
      } else if (status === 404) {
        console.error('Resource not found');
      } else if (status >= 500) {
        console.error('Server error. Please try again later.');
      }
    } else if (error.request) {
      // Request made but no response
      console.error('Network error. Please check your connection.');
    }

    return Promise.reject(error);
  }
);

/**
 * Search for anime
 * @param query - Search query string
 * @param page - Page number for pagination
 * @param signal - AbortSignal for request cancellation
 */
export const searchAnime = async (
  query: string,
  page: number = 1,
  signal?: AbortSignal
): Promise<AnimeSearchResponse> => {
  try {
    const response = await jikanApi.get<AnimeSearchResponse>('/anime', {
      params: {
        q: query,
        page,
        limit: 25,
      },
      signal,
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error) || (error as any).name === 'CanceledError') {
      throw new Error('Request cancelled');
    }
    throw error;
  }
};

/**
 * Get anime by ID
 * @param id - Anime MAL ID
 */
export const getAnimeById = async (id: number): Promise<AnimeDetailResponse> => {
  const response = await jikanApi.get<AnimeDetailResponse>(`/anime/${id}`);
  return response.data;
};

/**
 * Get anime characters
 * @param id - Anime MAL ID
 */
export const getAnimeCharacters = async (id: number): Promise<AnimeCharactersResponse> => {
  const response = await jikanApi.get<AnimeCharactersResponse>(`/anime/${id}/characters`);
  return response.data;
};

/**
 * Get anime recommendations
 * @param id - Anime MAL ID
 */
export const getAnimeRecommendations = async (id: number): Promise<AnimeRecommendationsResponse> => {
  const response = await jikanApi.get<AnimeRecommendationsResponse>(`/anime/${id}/recommendations`);
  return response.data;
};

export default jikanApi;
