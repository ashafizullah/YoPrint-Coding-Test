import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  Rating,
  Button,
  Skeleton,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ArrowBack,
  PlayArrow,
  Favorite,
  FavoriteBorder,
  People,
  CalendarToday,
  Movie,
  Tv,
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../hooks';
import {
  fetchAnimeById,
  fetchAnimeCharacters,
  fetchAnimeRecommendations,
  clearAnime,
} from '../store/animeSlice';
import { addFavorite, removeFavorite } from '../store/favoritesSlice';
import EmptyState from '../components/EmptyState';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const { currentAnime, characters, recommendations, status, error } = useAppSelector(
    (state) => state.anime
  );
  const favorites = useAppSelector((state) => state.favorites.items);

  const isFavorite = currentAnime
    ? favorites.some((fav) => fav.mal_id === currentAnime.mal_id)
    : false;

  useEffect(() => {
    if (id) {
      const animeId = parseInt(id);
      dispatch(fetchAnimeById(animeId));
      dispatch(fetchAnimeCharacters(animeId));
      dispatch(fetchAnimeRecommendations(animeId));
    }

    return () => {
      dispatch(clearAnime());
    };
  }, [id, dispatch]);

  const handleBack = () => {
    navigate('/');
  };

  const handleFavoriteToggle = () => {
    if (currentAnime) {
      if (isFavorite) {
        dispatch(removeFavorite(currentAnime.mal_id));
      } else {
        dispatch(
          addFavorite({
            mal_id: currentAnime.mal_id,
            title: currentAnime.title,
            image_url: currentAnime.images.jpg.image_url,
            addedAt: Date.now(),
          })
        );
      }
    }
  };

  const handleRecommendationClick = (animeId: number) => {
    navigate(`/anime/${animeId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (status === 'loading') {
    return (
      <Box>
        <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mb: 3 }}>
          Back to Search
        </Button>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Skeleton variant="rectangular" height={500} sx={{ borderRadius: 4 }} />
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Skeleton variant="text" height={60} />
            <Skeleton variant="text" height={40} width="60%" />
            <Box sx={{ my: 2 }}>
              <Skeleton variant="text" height={30} />
              <Skeleton variant="text" height={30} />
              <Skeleton variant="text" height={30} width="80%" />
            </Box>
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (status === 'failed' || !currentAnime) {
    return (
      <Box>
        <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mb: 3 }}>
          Back to Search
        </Button>
        <EmptyState type="error" message={error || 'Anime not found'} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Back Button */}
      <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mb: 3 }}>
        Back to Search
      </Button>

      {/* Hero Section */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 4,
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, rgba(41, 98, 255, 0.1) 0%, rgba(255, 110, 0, 0.1) 100%)'
            : 'linear-gradient(135deg, rgba(41, 98, 255, 0.05) 0%, rgba(255, 110, 0, 0.05) 100%)',
        }}
      >
        <Grid container spacing={4}>
          {/* Poster */}
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <Card elevation={3} sx={{ borderRadius: 4 }}>
              <CardMedia
                component="img"
                image={currentAnime.images.jpg.large_image_url || currentAnime.images.jpg.image_url}
                alt={currentAnime.title}
                sx={{ height: 'auto', maxHeight: 600 }}
              />
            </Card>
          </Grid>

          {/* Info */}
          <Grid size={{ xs: 12, md: 8, lg: 9 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
              <Typography variant={isMobile ? 'h4' : 'h3'} component="h1" fontWeight={700}>
                {currentAnime.title}
              </Typography>
              <IconButton onClick={handleFavoriteToggle} color="error" size="large">
                {isFavorite ? <Favorite fontSize="large" /> : <FavoriteBorder fontSize="large" />}
              </IconButton>
            </Box>

            {currentAnime.title_english && currentAnime.title_english !== currentAnime.title && (
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {currentAnime.title_english}
              </Typography>
            )}

            {currentAnime.title_japanese && (
              <Typography variant="body1" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
                {currentAnime.title_japanese}
              </Typography>
            )}

            {/* Rating */}
            {currentAnime.score && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Rating value={currentAnime.score / 2} precision={0.1} size="large" readOnly />
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {currentAnime.score.toFixed(2)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {currentAnime.scored_by?.toLocaleString()} users
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Tags */}
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
              {currentAnime.type && <Chip icon={<Tv />} label={currentAnime.type} color="primary" />}
              {currentAnime.status && (
                <Chip
                  label={currentAnime.status}
                  color={currentAnime.airing ? 'success' : 'default'}
                />
              )}
              {currentAnime.rating && <Chip label={currentAnime.rating} variant="outlined" />}
              {currentAnime.episodes && <Chip icon={<Movie />} label={`${currentAnime.episodes} episodes`} variant="outlined" />}
            </Box>

            {/* Meta Info */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {currentAnime.aired?.string && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarToday fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      <strong>Aired:</strong> {currentAnime.aired.string}
                    </Typography>
                  </Box>
                </Grid>
              )}
              {currentAnime.studios && currentAnime.studios.length > 0 && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Studio:</strong> {currentAnime.studios.map((s) => s.name).join(', ')}
                  </Typography>
                </Grid>
              )}
              {currentAnime.source && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Source:</strong> {currentAnime.source}
                  </Typography>
                </Grid>
              )}
              {currentAnime.duration && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Duration:</strong> {currentAnime.duration}
                  </Typography>
                </Grid>
              )}
            </Grid>

            {/* Trailer */}
            {currentAnime.trailer?.youtube_id && (
              <Button
                variant="contained"
                size="large"
                startIcon={<PlayArrow />}
                href={`https://www.youtube.com/watch?v=${currentAnime.trailer.youtube_id}`}
                target="_blank"
                sx={{ mb: 2 }}
              >
                Watch Trailer
              </Button>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Synopsis */}
      {currentAnime.synopsis && (
        <Paper elevation={0} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Typography variant="h5" gutterBottom fontWeight={600}>
            Synopsis
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            {currentAnime.synopsis}
          </Typography>
        </Paper>
      )}

      {/* Genres & Themes */}
      {(currentAnime.genres.length > 0 || currentAnime.themes.length > 0) && (
        <Paper elevation={0} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          {currentAnime.genres.length > 0 && (
            <Box sx={{ mb: currentAnime.themes.length > 0 ? 3 : 0 }}>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Genres
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {currentAnime.genres.map((genre) => (
                  <Chip key={genre.mal_id} label={genre.name} color="primary" />
                ))}
              </Box>
            </Box>
          )}
          {currentAnime.themes.length > 0 && (
            <Box>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Themes
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {currentAnime.themes.map((theme) => (
                  <Chip key={theme.mal_id} label={theme.name} variant="outlined" />
                ))}
              </Box>
            </Box>
          )}
        </Paper>
      )}

      {/* Characters */}
      {characters.length > 0 && (
        <Paper elevation={0} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Typography variant="h5" gutterBottom fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <People /> Characters
          </Typography>
          <Grid container spacing={2}>
            {characters.slice(0, 12).map((char) => (
              <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={char.character.mal_id}>
                <Card elevation={1} sx={{ height: '100%' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={char.character.images.jpg.image_url}
                    alt={char.character.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 1.5 }}>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {char.character.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {char.role}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <Paper elevation={0} sx={{ p: 4, borderRadius: 4 }}>
          <Typography variant="h5" gutterBottom fontWeight={600}>
            Recommendations
          </Typography>
          <Grid container spacing={2}>
            {recommendations.slice(0, 6).map((rec) => (
              <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={rec.entry.mal_id}>
                <Card
                  elevation={1}
                  sx={{ cursor: 'pointer', height: '100%' }}
                  onClick={() => handleRecommendationClick(rec.entry.mal_id)}
                >
                  <CardMedia
                    component="img"
                    height="250"
                    image={rec.entry.images.jpg.image_url}
                    alt={rec.entry.title}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 1.5 }}>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {rec.entry.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}
    </Box>
  );
};

export default DetailPage;
