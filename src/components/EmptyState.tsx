import { Box, Typography, Paper } from '@mui/material';
import { MovieFilter, SearchOff, ErrorOutline } from '@mui/icons-material';

interface EmptyStateProps {
  type: 'no-search' | 'no-results' | 'error';
  message?: string;
}

const EmptyState = ({ type, message }: EmptyStateProps) => {
  const getContent = () => {
    switch (type) {
      case 'no-search':
        return {
          icon: <MovieFilter sx={{ fontSize: 80, color: 'text.secondary' }} />,
          title: 'Start Your Anime Journey',
          subtitle: 'Search for your favorite anime using the search bar above',
        };
      case 'no-results':
        return {
          icon: <SearchOff sx={{ fontSize: 80, color: 'text.secondary' }} />,
          title: 'No Anime Found',
          subtitle: message || 'Try adjusting your search query or filters',
        };
      case 'error':
        return {
          icon: <ErrorOutline sx={{ fontSize: 80, color: 'error.main' }} />,
          title: 'Oops! Something Went Wrong',
          subtitle:
            message ||
            'We encountered an error. Please try again later or check your connection',
        };
      default:
        return {
          icon: <SearchOff sx={{ fontSize: 80, color: 'text.secondary' }} />,
          title: 'No Results',
          subtitle: 'Try a different search',
        };
    }
  };

  const content = getContent();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 6,
        textAlign: 'center',
        bgcolor: 'transparent',
      }}
    >
      <Box sx={{ mb: 3 }}>{content.icon}</Box>
      <Typography variant="h5" gutterBottom fontWeight={600} color="text.primary">
        {content.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" maxWidth="sm" mx="auto">
        {content.subtitle}
      </Typography>
    </Paper>
  );
};

export default EmptyState;
