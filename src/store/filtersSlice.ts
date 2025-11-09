import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { SearchFilters, SortOption, SortOrder } from '../types';

interface FiltersState {
  filters: SearchFilters;
  sort: SortOption | null;
  order: SortOrder;
}

const initialState: FiltersState = {
  filters: {
    type: '',
    status: '',
    rating: '',
    genres: [],
    minScore: null,
    maxScore: null,
  },
  sort: null,
  order: 'desc',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSort: (state, action: PayloadAction<SortOption | null>) => {
      state.sort = action.payload;
    },
    setOrder: (state, action: PayloadAction<SortOrder>) => {
      state.order = action.payload;
    },
    toggleGenre: (state, action: PayloadAction<number>) => {
      const genreId = action.payload;
      const index = state.filters.genres.indexOf(genreId);
      if (index > -1) {
        state.filters.genres.splice(index, 1);
      } else {
        state.filters.genres.push(genreId);
      }
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.sort = initialState.sort;
      state.order = initialState.order;
    },
  },
});

export const { setFilters, setSort, setOrder, toggleGenre, clearFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
