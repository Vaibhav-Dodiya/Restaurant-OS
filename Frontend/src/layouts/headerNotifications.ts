export type HeaderNotification = {
  id: string;
  title: string;
  description: string;
  time: string;
};

// Temporary mock data for UI demonstration only — replace with a live notifications feed.
export const MOCK_HEADER_NOTIFICATIONS: HeaderNotification[] = [
  {
    id: "ntf-1",
    title: "New order received",
    description: "Table 12 placed an order for 3 items.",
    time: "2m ago",
  },
  {
    id: "ntf-2",
    title: "Order delayed",
    description: "Order #1042 is taking longer than expected.",
    time: "14m ago",
  },
  {
    id: "ntf-3",
    title: "Payment collected",
    description: "Bill #884 was settled via UPI.",
    time: "41m ago",
  },
];
