import { useState, useEffect } from 'react';
import { TextField, InputAdornment, Box, IconButton, Tooltip } from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import { useAppDispatch } from '../hooks';
import { setSearchQuery, setPage } from '../store/searchSlice';

interface SearchBarProps {
  initialValue?: string;
  onSearchChange?: (value: string) => void;
}

const SearchBar = ({ initialValue = '', onSearchChange }: SearchBarProps) => {
  const [searchValue, setSearchValue] = useState(initialValue);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setSearchValue(initialValue);
  }, [initialValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    dispatch(setSearchQuery(value));
    dispatch(setPage(1)); // Reset to page 1 when search changes
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    dispatch(setSearchQuery(''));
    dispatch(setPage(1));
    if (onSearchChange) {
      onSearchChange('');
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <TextField
        fullWidth
        value={searchValue}
        onChange={handleChange}
        placeholder="Search for anime... (e.g., Naruto, One Piece, Attack on Titan)"
        variant="outlined"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="action" />
            </InputAdornment>
          ),
          endAdornment: searchValue && (
            <InputAdornment position="end">
              <Tooltip title="Clear search">
                <IconButton onClick={handleClear} edge="end" size="small">
                  <Clear />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
          sx: {
            fontSize: { xs: '0.9rem', sm: '1rem' },
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            bgcolor: 'background.paper',
            '&:hover': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
            },
          },
        }}
      />
    </Box>
  );
};

export default SearchBar;
