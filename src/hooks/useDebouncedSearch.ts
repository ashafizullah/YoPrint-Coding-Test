import { useEffect, useRef, useCallback } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { fetchAnimeSearch } from '../store/searchSlice';

const DEBOUNCE_DELAY = 250; // 250ms as per requirements

/**
 * Custom hook for debounced search with request cancellation
 * @param searchQuery - The search query string
 * @param page - Current page number
 * @param enabled - Whether search is enabled
 */
export const useDebouncedSearch = (searchQuery: string, page: number, enabled: boolean = true) => {
  const dispatch = useAppDispatch();
  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const performSearch = useCallback(
    (query: string, pageNum: number) => {
      // Cancel any ongoing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new AbortController for this request
      abortControllerRef.current = new AbortController();

      // Dispatch search with abort signal
      dispatch(
        fetchAnimeSearch({
          query,
          page: pageNum,
          signal: abortControllerRef.current.signal,
        })
      );
    },
    [dispatch]
  );

  useEffect(() => {
    if (!enabled || !searchQuery.trim()) {
      return;
    }

    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Set new timeout for debounced search
    timeoutRef.current = setTimeout(() => {
      performSearch(searchQuery, page);
    }, DEBOUNCE_DELAY);

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [searchQuery, page, enabled, performSearch]);
};
