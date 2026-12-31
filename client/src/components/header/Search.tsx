import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  IconButton,
  InputAdornment,
  OutlinedInput,
} from '@mui/material';

import {
  Search as SearchIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';

export const Search: React.FC<{ onSearch?: () => void }> = ({
  onSearch,
}) => {
  const [keyword, setKeyword] = useState<string>('');

  const navigate = useNavigate();

  const submitHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams({ keyword, page: '1' });
    navigate(keyword ? `/?${params}` : '/');
    onSearch?.();
  };

  const handleClear = () => {
    setKeyword('');
    navigate('/');
  };

  return (
    <form role="search" onSubmit={submitHandler}>
      <OutlinedInput
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search products"
        size="small"
        fullWidth
        inputProps={{ 'aria-label': 'Search products' }}
        endAdornment={
          <InputAdornment position="end">
            {keyword && (
              <IconButton
                aria-label="Clear search"
                size="small"
                onClick={handleClear}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton
              aria-label="Search"
              type="submit"
              size="small"
              edge="end"
            >
              <SearchIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        }
      />
    </form>
  );
};
