export const formatNaira = (value?: number | string | null) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(Number(value || 0));

export const formatCompactNaira = (value: number) =>
  "₦" + new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
