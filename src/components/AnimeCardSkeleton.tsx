import { Card, CardContent, Skeleton, Box } from '@mui/material';

const AnimeCardSkeleton = () => {
  return (
    <Card sx={{ height: '100%' }}>
      <Skeleton variant="rectangular" height={300} animation="wave" />
      <CardContent>
        <Skeleton variant="text" height={32} width="80%" animation="wave" />
        <Skeleton variant="text" height={32} width="60%" animation="wave" />
        <Box sx={{ display: 'flex', gap: 0.5, my: 1 }}>
          <Skeleton variant="rounded" width={60} height={24} animation="wave" />
          <Skeleton variant="rounded" width={70} height={24} animation="wave" />
        </Box>
        <Skeleton variant="text" height={20} animation="wave" />
        <Skeleton variant="text" height={20} animation="wave" />
        <Skeleton variant="text" height={20} width="70%" animation="wave" />
        <Box sx={{ mt: 2 }}>
          <Skeleton variant="text" height={20} width="50%" animation="wave" />
        </Box>
      </CardContent>
    </Card>
  );
};

export default AnimeCardSkeleton;
