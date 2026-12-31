import { ReactNode } from 'react';
import { Box } from '@mui/material';

import { Image } from './Image';

const IMAGE_HEIGHTS = {
  form: { xs: 180, md: 'min(80vh, 760px)' },
  feature: { xs: 340, md: 520 },
  hero: { xs: 'min(110vw, 560px)', md: 'min(82vh, 780px)' },
};

type SplitProps = {
  image: string;
  alt?: string;
  size: keyof typeof IMAGE_HEIGHTS;
  children: ReactNode;
};

export const Split: React.FC<SplitProps> = ({
  image,
  alt = '',
  size,
  children,
}) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        md: 'repeat(2, minmax(0, 1fr))',
      },
      height: '100%',
      bgcolor: size === 'form' ? undefined : 'background.paper',
    }}
  >
    <Image
      src={image}
      alt={alt}
      focus="50% 35%"
      sx={{ height: IMAGE_HEIGHTS[size] }}
    />
    <Box
      sx={{
        alignSelf: 'center',
        width: '100%',
        maxWidth: 620,
        px: { xs: 3, md: 8 },
        py: { xs: 4, md: 8 },
      }}
    >
      {children}
    </Box>
  </Box>
);
