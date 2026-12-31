import { IMAGE_RATIO } from '../theme/tokens';
import { Image } from './Image';

const THUMBNAIL_WIDTHS = {
  small: 40,
  medium: 64,
  large: { xs: 88, md: 120 },
};

/** Decorative: always shown next to the product's name */
export const Thumbnail: React.FC<{
  src: string;
  size?: keyof typeof THUMBNAIL_WIDTHS;
}> = ({ src, size = 'medium' }) => (
  <Image
    src={src}
    alt=""
    ratio={IMAGE_RATIO}
    sx={{ width: THUMBNAIL_WIDTHS[size], flexShrink: 0 }}
  />
);
