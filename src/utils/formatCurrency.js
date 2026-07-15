export const formatCurrency = (value) => {
  if (!value) return "$0";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact", // Changes 25,000,000 to 25M
    compactDisplay: "short", // Ensures it uses 'M' or 'K'
    maximumFractionDigits: 1, // e.g., $25.5M instead of $25.48M
  }).format(value);
};
