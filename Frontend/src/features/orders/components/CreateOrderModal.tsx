import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { useTablesQuery } from "@/features/tables/hooks/useTables";

import { useCreateOrder } from "../hooks/useOrders";
import type { DraftOrderItem, OrderType } from "../types/order.types";
import { OrderCartList } from "./OrderCartList";
import { OrderItemPicker } from "./OrderItemPicker";

type CreateOrderModalProps = {
  open: boolean;
  onClose: () => void;
};

const ORDER_TYPE_OPTIONS: OrderType[] = ["DINE_IN", "TAKEAWAY", "DELIVERY"];

export const CreateOrderModal = ({ open, onClose }: CreateOrderModalProps) => {
  const [orderType, setOrderType] = useState<OrderType>("DINE_IN");
  const [tableId, setTableId] = useState("");
  const [draftItems, setDraftItems] = useState<DraftOrderItem[]>([]);

  const availableTables = useTablesQuery({ limit: 50, status: "AVAILABLE" });
  const createOrder = useCreateOrder();

  const resetAndClose = () => {
    setOrderType("DINE_IN");
    setTableId("");
    setDraftItems([]);
    onClose();
  };

  const handleSubmit = async () => {
    if (draftItems.length === 0) {
      toast.error("Add at least one item to the order.");
      return;
    }

    if (orderType === "DINE_IN" && !tableId) {
      toast.error("Select a table for a dine-in order.");
      return;
    }

    await createOrder.mutateAsync({
      orderType,
      tableId: orderType === "DINE_IN" ? tableId : undefined,
      items: draftItems.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
        modifierIds: item.modifierIds,
        notes: item.notes,
      })),
    });

    resetAndClose();
  };

  return (
    <Modal open={open} onClose={resetAndClose} title="New order" description="Build an order from your menu." size="lg">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Select
            label="Order type"
            value={orderType}
            onChange={(event) => setOrderType(event.target.value as OrderType)}
          >
            {ORDER_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type.replace("_", " ")}
              </option>
            ))}
          </Select>

          {orderType === "DINE_IN" && (
            <Select label="Table" value={tableId} onChange={(event) => setTableId(event.target.value)}>
              <option value="">Select a table</option>
              {availableTables.data?.data.map((table) => (
                <option key={table.id} value={table.id}>
                  {table.tableNumber} {table.floor ? `(${table.floor})` : ""}
                </option>
              ))}
            </Select>
          )}
        </div>

        <OrderItemPicker onAdd={(item) => setDraftItems((current) => [...current, item])} />

        <OrderCartList
          items={draftItems}
          onRemove={(key) => setDraftItems((current) => current.filter((draft) => draft.key !== key))}
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            onClick={resetAndClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => void handleSubmit()}
            isLoading={createOrder.isPending}
            className="w-auto px-4"
          >
            Place order
          </Button>
        </div>
      </div>
    </Modal>
  );
};
