import { Link, useLocation } from 'react-router-dom';
import { Box, Pagination, PaginationItem } from '@mui/material';

export const Paginate: React.FC<{
  pages: number;
  page: number;
}> = ({ pages, page }) => {
  const { pathname, search } = useLocation();

  if (pages <= 1) {
    return null;
  }

  // Keep the current search and filter when changing page
  const pageLink = (target: number | null) => {
    const params = new URLSearchParams(search);
    params.set('page', String(target ?? 1));
    return `${pathname}?${params}`;
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
      <Pagination
        page={page}
        count={pages}
        color="primary"
        renderItem={(item) => (
          <PaginationItem
            component={Link}
            to={pageLink(item.page)}
            {...item}
          />
        )}
      />
    </Box>
  );
};
