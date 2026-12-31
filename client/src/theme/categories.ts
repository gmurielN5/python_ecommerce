import cleanse from '../assets/categories/cleanse.jpg';
import hydrate from '../assets/categories/hydrate.jpg';
import body from '../assets/categories/body.jpg';
import home from '../assets/categories/home.jpg';

export type CategoryInfo = {
  /** Matches the product's category in the API */
  name: string;
  /** Taken from the image, and dark enough for white text */
  color: string;
  tint: string;
  line: string;
  image: string;
};

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Cleanse',
    color: '#56632F',
    tint: '#E7E9D8',
    line: 'Cleansers and masks',
    image: cleanse,
  },
  {
    name: 'Hydrate',
    color: '#1F6386',
    tint: '#DCEAF1',
    line: 'Serums and creams',
    image: hydrate,
  },
  {
    name: 'Body',
    color: '#AD4A12',
    tint: '#FAE5D3',
    line: 'Oils and balms',
    image: body,
  },
  {
    name: 'Home',
    color: '#5F5CA3',
    tint: '#E6E5F4',
    line: 'Candles and room mists',
    image: home,
  },
];

export const findCategory = (
  name?: string | null
): CategoryInfo | undefined =>
  CATEGORIES.find(
    (category) => category.name.toLowerCase() === name?.toLowerCase()
  );
