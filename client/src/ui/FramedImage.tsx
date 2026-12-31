import { styled } from '@mui/material/styles';

import { IMAGE_RATIO } from '../theme/tokens';
import { Image } from './Image';

const Frame = styled('div')(({ theme }) => ({
  position: 'relative',
  aspectRatio: IMAGE_RATIO,
  overflow: 'hidden',
  backgroundColor: theme.palette.divider,
  '& img': {
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.complex,
      easing: theme.transitions.easing.easeOut,
    }),
  },
  'a:hover & img': { transform: 'scale(1.03)' },
}));

const Badge = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  position: 'absolute',
  top: theme.spacing(1.5),
  left: theme.spacing(1.5),
  padding: theme.spacing(0.5, 1.25),
  fontWeight: 600,
  backgroundColor: theme.palette.background.paper,
}));

type FramedImageProps = {
  src: string;
  badge?: string;
};

export const FramedImage: React.FC<FramedImageProps> = ({
  src,
  badge,
}) => (
  <Frame>
    {src && <Image src={src} alt="" loading="lazy" />}
    {badge && <Badge>{badge}</Badge>}
  </Frame>
);
