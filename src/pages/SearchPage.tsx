import { Box, Grid, Pagination, Typography } from '@mui/material';
import { useAppSelector, useAppDispatch, useDebouncedSearch } from '../hooks';
import { setPage } from '../store/searchSlice';
import SearchBar from '../components/SearchBar';
import AnimeCard from '../components/AnimeCard';
import AnimeCardSkeleton from '../components/AnimeCardSkeleton';
import EmptyState from '../components/EmptyState';

const SearchPage = () => {
  const dispatch = useAppDispatch();
  const { results, status, error, currentPage, totalPages, searchQuery } = useAppSelector(
    (state) => state.search
  );

  // Use debounced search hook
  useDebouncedSearch(searchQuery, currentPage, searchQuery.trim().length > 0);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    dispatch(setPage(page));
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    // Show skeleton loaders while loading
    if (status === 'loading') {
      return (
        <Grid container spacing={3}>
          {Array.from({ length: 12 }).map((_, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={`skeleton-${index}`}>
              <AnimeCardSkeleton />
            </Grid>
          ))}
        </Grid>
      );
    }

    // Show error state
    if (status === 'failed' && error) {
      return <EmptyState type="error" message={error} />;
    }

    // Show empty state when no search query
    if (!searchQuery.trim()) {
      return <EmptyState type="no-search" />;
    }

    // Show no results state
    if (status === 'succeeded' && results.length === 0) {
      return <EmptyState type="no-results" />;
    }

    // Show results
    if (status === 'succeeded' && results.length > 0) {
      return (
        <>
          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" color="text.secondary">
              Found <strong>{results.length}</strong> results for "
              <strong>{searchQuery}</strong>"
              {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {results.map((anime) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={anime.mal_id}>
                <AnimeCard anime={anime} />
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
                siblingCount={1}
                boundaryCount={1}
              />
            </Box>
          )}
        </>
      );
    }

    return null;
  };

  return (
    <Box>
      {/* Search Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 700,
            textAlign: 'center',
            mb: 2,
          }}
        >
          Discover Anime
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            textAlign: 'center',
            mb: 4,
            maxWidth: 'md',
            mx: 'auto',
          }}
        >
          Search through thousands of anime titles and find your next adventure
        </Typography>
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <SearchBar />
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ minHeight: '400px' }}>{renderContent()}</Box>
    </Box>
  );
};

export default SearchPage;
