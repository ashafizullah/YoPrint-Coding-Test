import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './searchSlice';
import animeReducer from './animeSlice';
import favoritesReducer from './favoritesSlice';
import themeReducer from './themeSlice';
import filtersReducer from './filtersSlice';

export const store = configureStore({
  reducer: {
    search: searchReducer,
    anime: animeReducer,
    favorites: favoritesReducer,
    theme: themeReducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore AbortSignal in actions
        ignoredActionPaths: ['meta.arg.signal'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
