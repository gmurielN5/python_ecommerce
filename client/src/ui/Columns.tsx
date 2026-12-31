import { ReactNode } from 'react';
import { Box } from '@mui/material';

type ColumnsProps = {
  ratio?: number[];
  align?: 'start' | 'end';
  children: ReactNode;
};

export const Columns: React.FC<ColumnsProps> = ({
  ratio = [2, 1],
  align = 'start',
  children,
}) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        md: ratio.map((width) => `minmax(0, ${width}fr)`).join(' '),
      },
      gap: { xs: 3, md: 6 },
      alignItems: align,
    }}
  >
    {children}
  </Box>
);
