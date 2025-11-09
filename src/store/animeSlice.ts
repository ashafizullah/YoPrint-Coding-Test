import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Anime, AnimeCharacter, AnimeRecommendation, RequestStatus } from '../types';
import { getAnimeById, getAnimeCharacters, getAnimeRecommendations } from '../services/jikanApi';

interface AnimeState {
  currentAnime: Anime | null;
  characters: AnimeCharacter[];
  recommendations: AnimeRecommendation[];
  status: RequestStatus;
  charactersStatus: RequestStatus;
  recommendationsStatus: RequestStatus;
  error: string | null;
}

const initialState: AnimeState = {
  currentAnime: null,
  characters: [],
  recommendations: [],
  status: 'idle',
  charactersStatus: 'idle',
  recommendationsStatus: 'idle',
  error: null,
};

export const fetchAnimeById = createAsyncThunk(
  'anime/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await getAnimeById(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch anime details');
    }
  }
);

export const fetchAnimeCharacters = createAsyncThunk(
  'anime/fetchCharacters',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await getAnimeCharacters(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch characters');
    }
  }
);

export const fetchAnimeRecommendations = createAsyncThunk(
  'anime/fetchRecommendations',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await getAnimeRecommendations(id);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch recommendations');
    }
  }
);

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    clearAnime: (state) => {
      state.currentAnime = null;
      state.characters = [];
      state.recommendations = [];
      state.status = 'idle';
      state.charactersStatus = 'idle';
      state.recommendationsStatus = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch anime by ID
      .addCase(fetchAnimeById.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAnimeById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentAnime = action.payload;
        state.error = null;
      })
      .addCase(fetchAnimeById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      // Fetch characters
      .addCase(fetchAnimeCharacters.pending, (state) => {
        state.charactersStatus = 'loading';
      })
      .addCase(fetchAnimeCharacters.fulfilled, (state, action) => {
        state.charactersStatus = 'succeeded';
        state.characters = action.payload;
      })
      .addCase(fetchAnimeCharacters.rejected, (state) => {
        state.charactersStatus = 'failed';
      })
      // Fetch recommendations
      .addCase(fetchAnimeRecommendations.pending, (state) => {
        state.recommendationsStatus = 'loading';
      })
      .addCase(fetchAnimeRecommendations.fulfilled, (state, action) => {
        state.recommendationsStatus = 'succeeded';
        state.recommendations = action.payload;
      })
      .addCase(fetchAnimeRecommendations.rejected, (state) => {
        state.recommendationsStatus = 'failed';
      });
  },
});

export const { clearAnime } = animeSlice.actions;
export default animeSlice.reducer;
