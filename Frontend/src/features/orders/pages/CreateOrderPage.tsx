import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { useTablesQuery } from "@/features/tables/hooks/useTables";
import type { TableStatus } from "@/features/tables/types/table.types";
import { formatCurrency } from "@/lib/currency";

import { OrderCartList } from "../components/OrderCartList";
import { OrderItemPicker } from "../components/OrderItemPicker";
import { useCreateOrder } from "../hooks/useOrders";
import type { DraftOrderItem, OrderType } from "../types/order.types";

const ORDER_TYPE_OPTIONS: OrderType[] = ["DINE_IN", "TAKEAWAY", "DELIVERY"];

const STATUS_TONE: Record<TableStatus, "success" | "warning" | "info" | "neutral"> = {
  AVAILABLE: "success",
  OCCUPIED: "warning",
  RESERVED: "info",
  CLEANING: "neutral",
};

const STEP_LABELS = ["Select table", "Build the order", "Confirm & place"] as const;

export const CreateOrderPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<OrderType>("DINE_IN");
  const [tableId, setTableId] = useState("");
  const [draftItems, setDraftItems] = useState<DraftOrderItem[]>([]);

  const tablesQuery = useTablesQuery({ limit: 100 });
  const createOrder = useCreateOrder();

  const total = draftItems.reduce(
    (sum, item) => sum + (item.unitPrice + item.modifierTotal) * item.quantity,
    0
  );

  const selectedTable = tablesQuery.data?.data.find((table) => table.id === tableId);
  const canProceedFromStep1 = orderType !== "DINE_IN" || Boolean(tableId);

  const handlePlaceOrder = async () => {
    if (draftItems.length === 0) {
      toast.error("Add at least one item to the order.");
      return;
    }

    // Do not show a successful order state before the backend confirms it —
    // mutateAsync rejects on failure, so navigation only runs on success.
    const order = await createOrder.mutateAsync({
      orderType,
      tableId: orderType === "DINE_IN" ? tableId : undefined,
      items: draftItems.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
        modifierIds: item.modifierIds,
        notes: item.notes,
      })),
    });

    navigate("/waiter/orders", { state: { placedOrderId: order.id } });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text">New order</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Step {step} of 3: {STEP_LABELS[step - 1]}
        </p>
      </div>

      {step === 1 && (
        <Card className="flex flex-col gap-4 p-5">
          <Select
            label="Order type"
            value={orderType}
            onChange={(event) => {
              setOrderType(event.target.value as OrderType);
              setTableId("");
            }}
          >
            {ORDER_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type.replace("_", " ")}
              </option>
            ))}
          </Select>

          {orderType === "DINE_IN" && (
            <div>
              <p className="mb-2 text-sm font-medium text-text">Select a table</p>
              {tablesQuery.isLoading && (
                <p className="text-sm text-text-secondary">Loading tables...</p>
              )}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {tablesQuery.data?.data.map((table) => {
                  const disabled = table.status !== "AVAILABLE";
                  const selected = table.id === tableId;

                  return (
                    <button
                      key={table.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setTableId(table.id)}
                      className={`rounded-card border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                        selected
                          ? "border-primary bg-soft-green"
                          : "border-border bg-surface hover:border-primary"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-text">
                          {table.tableNumber}
                        </p>
                        <Badge tone={STATUS_TONE[table.status]}>{table.status}</Badge>
                      </div>
                      <p className="mt-1 text-xs text-text-secondary">Seats {table.capacity}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <Button
              type="button"
              disabled={!canProceedFromStep1}
              onClick={() => setStep(2)}
              className="w-auto px-4"
            >
              Next: Build order
            </Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <OrderItemPicker onAdd={(item) => setDraftItems((current) => [...current, item])} />

          <OrderCartList
            items={draftItems}
            onRemove={(key) =>
              setDraftItems((current) => current.filter((draft) => draft.key !== key))
            }
          />

          <div className="flex justify-between">
            <Button
              type="button"
              onClick={() => setStep(1)}
              className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
            >
              Back
            </Button>
            <Button
              type="button"
              disabled={draftItems.length === 0}
              onClick={() => setStep(3)}
              className="w-auto px-4"
            >
              Next: Confirm
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <Card className="flex flex-col gap-4 p-5">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-text-secondary">Order type</p>
              <p className="font-medium text-text">{orderType.replace("_", " ")}</p>
            </div>
            <div>
              <p className="text-text-secondary">Table</p>
              <p className="font-medium text-text">{selectedTable?.tableNumber ?? "—"}</p>
            </div>
          </div>

          <OrderCartList items={draftItems} />

          <div className="flex items-center justify-between text-sm font-semibold text-text">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>

          <div className="flex justify-between">
            <Button
              type="button"
              onClick={() => setStep(2)}
              className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
            >
              Back
            </Button>
            <Button
              type="button"
              isLoading={createOrder.isPending}
              onClick={() => void handlePlaceOrder()}
              className="w-auto px-4"
            >
              Place order
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
