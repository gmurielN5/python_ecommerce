const MAX_PER_ORDER = 10;

// A cart can already hold more than the limit, from the product cards
export const quantityOptions = (
  stock: number,
  chosen = 1
): number[] =>
  Array.from(
    { length: Math.min(stock, Math.max(MAX_PER_ORDER, chosen)) },
    (_, index) => index + 1
  );
