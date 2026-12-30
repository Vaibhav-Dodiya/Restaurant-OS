import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import { useUpdateOrder } from "../hooks/useOrders";
import type { DraftOrderItem, Order } from "../types/order.types";
import { OrderCartList } from "./OrderCartList";
import { OrderItemPicker } from "./OrderItemPicker";

type EditOrderModalProps = {
  order: Order;
  onClose: () => void;
};

const toDraftItems = (order: Order): DraftOrderItem[] =>
  order.items.map((item) => ({
    key: item.id,
    variantId: item.variantId,
    variantName: item.variant.name,
    menuItemName: item.variant.menuItem.name,
    unitPrice: Number(item.variant.price),
    quantity: item.quantity,
    modifierIds: item.modifiers.map((modifier) => modifier.modifierId),
    modifierLabel: item.modifiers.map((modifier) => modifier.modifier.name).join(", "),
    modifierTotal: item.modifiers.reduce(
      (sum, modifier) => sum + Number(modifier.priceAdjustment),
      0
    ),
    notes: item.notes ?? undefined,
  }));

// Mount this component only while editing a specific order, keyed by its id
// (see OrderDetailModal), so the draft cart initializes fresh per order
// without needing an effect to resync state from a changing prop.
export const EditOrderModal = ({ order, onClose }: EditOrderModalProps) => {
  const [draftItems, setDraftItems] = useState<DraftOrderItem[]>(() => toDraftItems(order));
  const updateOrder = useUpdateOrder();

  const handleSubmit = async () => {
    if (draftItems.length === 0) {
      toast.error("An order must have at least one item.");
      return;
    }

    await updateOrder.mutateAsync({
      id: order.id,
      items: draftItems.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
        modifierIds: item.modifierIds,
        notes: item.notes,
      })),
    });

    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={`Edit order ${order.id.slice(-8).toUpperCase()}`}
      description="Add or remove items while the order is still pending."
      size="lg"
    >
      <div className="flex flex-col gap-4">
        <OrderItemPicker onAdd={(item) => setDraftItems((current) => [...current, item])} />

        <OrderCartList
          items={draftItems}
          onRemove={(key) => setDraftItems((current) => current.filter((draft) => draft.key !== key))}
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            onClick={onClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => void handleSubmit()}
            isLoading={updateOrder.isPending}
            className="w-auto px-4"
          >
            Save changes
          </Button>
        </div>
      </div>
    </Modal>
  );
};
