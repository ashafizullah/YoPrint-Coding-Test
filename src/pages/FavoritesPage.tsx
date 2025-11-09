import { Box, Grid, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ArrowBack } from '@mui/icons-material';
import { useAppSelector } from '../hooks';
import type { Anime } from '../types';
import AnimeCard from '../components/AnimeCard';
import EmptyState from '../components/EmptyState';

const FavoritesPage = () => {
  const navigate = useNavigate();
  const favorites = useAppSelector((state) => state.favorites.items);

  const handleBackClick = () => {
    navigate('/');
  };

  // Convert favorites to Anime format for AnimeCard
  const favoriteAnimes: Anime[] = favorites.map((fav) => ({
    mal_id: fav.mal_id,
    url: '',
    images: {
      jpg: {
        image_url: fav.image_url,
        large_image_url: fav.image_url,
        small_image_url: fav.image_url,
      },
      webp: {
        image_url: fav.image_url,
        large_image_url: fav.image_url,
        small_image_url: fav.image_url,
      },
    },
    trailer: {
      youtube_id: null,
      url: null,
      embed_url: null,
      images: {
        image_url: null,
        small_image_url: null,
        medium_image_url: null,
        large_image_url: null,
        maximum_image_url: null,
      },
    },
    approved: true,
    titles: [{ type: 'Default', title: fav.title }],
    title: fav.title,
    title_english: null,
    title_japanese: null,
    title_synonyms: [],
    type: null,
    source: null,
    episodes: null,
    status: null,
    airing: false,
    aired: {
      from: null,
      to: null,
      prop: {
        from: { day: null, month: null, year: null },
        to: { day: null, month: null, year: null },
      },
      string: '',
    },
    duration: null,
    rating: null,
    score: null,
    scored_by: null,
    rank: null,
    popularity: null,
    members: null,
    favorites: null,
    synopsis: null,
    background: null,
    season: null,
    year: null,
    broadcast: {
      day: null,
      time: null,
      timezone: null,
      string: null,
    },
    producers: [],
    licensors: [],
    studios: [],
    genres: [],
    explicit_genres: [],
    themes: [],
    demographics: [],
  }));

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleBackClick}
          sx={{ mb: 2 }}
        >
          Back to Search
        </Button>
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
          My Favorites
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            textAlign: 'center',
            mb: 4,
          }}
        >
          {favorites.length > 0
            ? `You have ${favorites.length} favorite anime${favorites.length > 1 ? 's' : ''}`
            : 'You haven\'t added any favorites yet'}
        </Typography>
      </Box>

      {favorites.length === 0 ? (
        <EmptyState type="no-results" message="Start adding your favorite anime from the search page!" />
      ) : (
        <Grid container spacing={3}>
          {favoriteAnimes.map((anime) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={anime.mal_id}>
              <AnimeCard anime={anime} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default FavoritesPage;
