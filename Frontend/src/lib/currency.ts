export const formatCurrency = (value: number | string): string => {
  const numericValue = typeof value === "string" ? Number(value) : value;
  return `₹${numericValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
};

export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
