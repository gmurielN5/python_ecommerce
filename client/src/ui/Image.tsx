import { styled } from '@mui/material/styles';

type ImageProps = {
  /** Such as '4 / 5'. Fills the parent's height when left out. */
  ratio?: string;
  focus?: string;
};

export const Image = styled('img', {
  shouldForwardProp: (prop) => prop !== 'ratio' && prop !== 'focus',
})<ImageProps>(({ ratio, focus }) => ({
  width: '100%',
  height: ratio ? 'auto' : '100%',
  aspectRatio: ratio,
  objectFit: 'cover',
  objectPosition: focus,
}));
