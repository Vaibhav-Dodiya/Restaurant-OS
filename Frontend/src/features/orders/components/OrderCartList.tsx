import { Trash2 } from "lucide-react";

import type { DraftOrderItem } from "../types/order.types";

type OrderCartListProps = {
  items: DraftOrderItem[];
  onRemove?: (key: string) => void;
};

export const OrderCartList = ({ items, onRemove }: OrderCartListProps) => {
  if (items.length === 0) return null;

  const total = items.reduce(
    (sum, item) => sum + (item.unitPrice + item.modifierTotal) * item.quantity,
    0
  );

  return (
    <div className="rounded-card border border-border">
      {items.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5 text-sm last:border-0"
        >
          <div className="min-w-0">
            <p className="truncate font-medium text-text">
              {item.quantity}&times; {item.menuItemName} ({item.variantName})
            </p>
            {item.modifierLabel && (
              <p className="truncate text-xs text-text-secondary">{item.modifierLabel}</p>
            )}
            {item.notes && <p className="truncate text-xs text-text-secondary">Note: {item.notes}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-medium text-text">
              ₹{((item.unitPrice + item.modifierTotal) * item.quantity).toFixed(2)}
            </span>
            {onRemove && (
              <button
                type="button"
                aria-label="Remove item"
                onClick={() => onRemove(item.key)}
                className="text-text-secondary hover:text-red-500"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-text">
        <span>Total</span>
        <span>₹{total.toFixed(2)}</span>
      </div>
    </div>
  );
};
