import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Anime, RequestStatus } from '../types';
import { searchAnime } from '../services/jikanApi';

interface SearchState {
  results: Anime[];
  status: RequestStatus;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  totalResults: number;
  searchQuery: string;
}

const initialState: SearchState = {
  results: [],
  status: 'idle',
  error: null,
  currentPage: 1,
  totalPages: 1,
  hasNextPage: false,
  totalResults: 0,
  searchQuery: '',
};

export const fetchAnimeSearch = createAsyncThunk(
  'search/fetchAnime',
  async (params: { query: string; page: number; signal?: AbortSignal }, { rejectWithValue }) => {
    try {
      const response = await searchAnime(params.query, params.page, params.signal);
      return {
        results: response.data,
        pagination: response.pagination,
        query: params.query,
      };
    } catch (error: any) {
      if (error.name === 'AbortError' || error.name === 'CanceledError') {
        // Silently ignore aborted requests
        return rejectWithValue('Request cancelled');
      }
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch anime');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.results = [];
      state.status = 'idle';
      state.error = null;
      state.currentPage = 1;
      state.totalPages = 1;
      state.hasNextPage = false;
      state.totalResults = 0;
      state.searchQuery = '';
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnimeSearch.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAnimeSearch.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.results = action.payload.results;
        state.currentPage = action.payload.pagination.current_page;
        state.totalPages = action.payload.pagination.last_visible_page;
        state.hasNextPage = action.payload.pagination.has_next_page;
        state.totalResults = action.payload.pagination.items.total;
        state.searchQuery = action.payload.query;
        state.error = null;
      })
      .addCase(fetchAnimeSearch.rejected, (state, action) => {
        if (action.payload !== 'Request cancelled') {
          state.status = 'failed';
          state.error = action.payload as string;
        }
      });
  },
});

export const { clearSearch, setSearchQuery, setPage } = searchSlice.actions;
export default searchSlice.reducer;
