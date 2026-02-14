const UGX_PER_USD = 3700;

const ugxFormatter = new Intl.NumberFormat('en-UG', {
  style: 'currency',
  currency: 'UGX',
  maximumFractionDigits: 0,
});

export const formatUGX = (usdAmount: number): string => {
  return ugxFormatter.format(Math.round(usdAmount * UGX_PER_USD));
};
