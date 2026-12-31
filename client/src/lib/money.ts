const formatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

// The API sends decimals as strings
export const formatMoney = (amount: number | string): string =>
  formatter.format(Number(amount));
