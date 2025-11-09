import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Rating,
  Tooltip,
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import type { Anime } from '../types';
import { useAppDispatch, useAppSelector } from '../hooks';
import { addFavorite, removeFavorite } from '../store/favoritesSlice';

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard = ({ anime }: AnimeCardProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);

  const isFavorite = favorites.some((fav) => fav.mal_id === anime.mal_id);

  const handleCardClick = () => {
    navigate(`/anime/${anime.mal_id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(anime.mal_id));
    } else {
      dispatch(
        addFavorite({
          mal_id: anime.mal_id,
          title: anime.title,
          image_url: anime.images.jpg.image_url,
          addedAt: Date.now(),
        })
      );
    }
  };

  return (
    <Card
      onClick={handleCardClick}
      sx={{
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'visible',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="300"
          image={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
          alt={anime.title}
          sx={{
            objectFit: 'cover',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          }}
        />
        <IconButton
          onClick={handleFavoriteClick}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 1)',
            },
          }}
        >
          {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
        </IconButton>

        {anime.score && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              bgcolor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              px: 1.5,
              py: 0.5,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <Typography variant="body2" fontWeight="bold">
              {anime.score.toFixed(1)}
            </Typography>
            <Typography variant="caption">★</Typography>
          </Box>
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Tooltip title={anime.title}>
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: '3em',
              lineHeight: 1.5,
              fontWeight: 600,
            }}
          >
            {anime.title}
          </Typography>
        </Tooltip>

        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
          {anime.type && (
            <Chip label={anime.type} size="small" color="primary" variant="outlined" />
          )}
          {anime.status && (
            <Chip
              label={anime.status}
              size="small"
              color={anime.airing ? 'success' : 'default'}
              variant="outlined"
            />
          )}
        </Box>

        {anime.synopsis && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.5,
            }}
          >
            {anime.synopsis}
          </Typography>
        )}

        <Box sx={{ mt: 'auto', pt: 1 }}>
          {anime.score && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Rating value={anime.score / 2} precision={0.1} size="small" readOnly />
              <Typography variant="caption" color="text.secondary">
                ({anime.scored_by?.toLocaleString()})
              </Typography>
            </Box>
          )}
          <Typography variant="caption" color="text.secondary">
            {anime.episodes ? `${anime.episodes} episodes` : 'Episodes: N/A'} •{' '}
            {anime.year || 'Year: N/A'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AnimeCard;
