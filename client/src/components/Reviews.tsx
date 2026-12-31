import { ProductType } from '../store/products/productsSlice';
import { Columns, Panel, Section } from '../ui';
import { ReviewForm } from './ReviewForm';
import { ReviewList } from './ReviewList';

export const Reviews: React.FC<{ product: ProductType }> = ({
  product,
}) => (
  <Section title="Reviews">
    <Columns ratio={[3, 2]}>
      <ReviewList product={product} />
      <Panel title="Write a review">
        <ReviewForm product={product} />
      </Panel>
    </Columns>
  </Section>
);
