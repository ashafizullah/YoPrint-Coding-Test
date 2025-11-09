import { Outlet, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  useTheme,
  Button,
  Badge,
} from '@mui/material';
import { Brightness4, Brightness7, Movie, Favorite } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../hooks';
import { toggleTheme } from '../store/themeSlice';
import ScrollToTop from './ScrollToTop';

const Layout = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const favoritesCount = useAppSelector((state) => state.favorites.items.length);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleFavoritesClick = () => {
    navigate('/favorites');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <AppBar
        position="sticky"
        elevation={1}
        color="default"
        sx={{
          bgcolor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#fff',
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 3, md: 4, lg: 6 } }}>
          <Movie
            sx={{
              mr: 2,
              fontSize: 32,
              color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
            }}
          />
          <Typography
            variant="h6"
            onClick={handleHomeClick}
            sx={{
              fontWeight: 700,
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              fontSize: { xs: '1.1rem', sm: '1.25rem' },
              cursor: 'pointer',
            }}
          >
            Anime Search
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Button
            onClick={handleFavoritesClick}
            startIcon={
              <Badge badgeContent={favoritesCount} color="error">
                <Favorite />
              </Badge>
            }
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              mr: 1,
              display: { xs: 'none', sm: 'flex' },
            }}
          >
            Favorites
          </Button>

          <IconButton
            onClick={handleFavoritesClick}
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              mr: 1,
              display: { xs: 'flex', sm: 'none' },
            }}
          >
            <Badge badgeContent={favoritesCount} color="error">
              <Favorite />
            </Badge>
          </IconButton>

          <IconButton
            onClick={handleThemeToggle}
            aria-label="toggle theme"
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
            }}
          >
            {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          py: 4,
          px: { xs: 2, sm: 3, md: 4, lg: 6 },
          width: '100%',
          bgcolor: 'background.default',
        }}
      >
        <Outlet />
      </Box>

      <ScrollToTop />

      <Box
        component="footer"
        sx={{
          py: 3,
          px: { xs: 2, sm: 3, md: 4, lg: 6 },
          mt: 'auto',
          backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#f5f5f5',
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Typography variant="body2" color="text.secondary" align="center">
          Coding Test Adam Suchi Hafizullah,{' '}
          <a
            href="https://www.linkedin.com/in/ashafizullah/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: theme.palette.primary.main,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            LinkedIn
          </a>
          , 2025, YoPrint | Powered by{' '}
          <a
            href="https://jikan.moe/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: theme.palette.primary.main,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Jikan API
          </a>
        </Typography>
      </Box>
    </Box>
  );
};

export default Layout;
