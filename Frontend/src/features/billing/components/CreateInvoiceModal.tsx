import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { orderService } from "@/features/orders/services/orderService";
import { formatCurrency } from "@/lib/currency";

import { useCreateInvoice } from "../hooks/useBilling";

type CreateInvoiceModalProps = {
  open: boolean;
  onClose: () => void;
};

export const CreateInvoiceModal = ({ open, onClose }: CreateInvoiceModalProps) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const createInvoice = useCreateInvoice();

  const completedOrders = useQuery({
    queryKey: ["billing", "completed-orders"],
    queryFn: () => orderService.list({ status: "COMPLETED", limit: 50 }),
    enabled: open,
  });

  const handleClose = () => {
    setSelectedOrderId(null);
    onClose();
  };

  const handleSubmit = async () => {
    if (!selectedOrderId) return;

    await createInvoice.mutateAsync({ orderId: selectedOrderId });
    handleClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Create invoice"
      description="Pick a completed order to generate its bill. Discounts aren't available yet — they need a backend lookup endpoint first."
      size="md"
    >
      <div className="flex flex-col gap-4">
        <div className="max-h-72 overflow-y-auto rounded-control border border-border">
          {completedOrders.isLoading && (
            <p className="p-3 text-sm text-text-secondary">Loading completed orders...</p>
          )}
          {!completedOrders.isLoading && (completedOrders.data?.data.length ?? 0) === 0 && (
            <p className="p-3 text-sm text-text-secondary">
              No completed orders are available to invoice right now.
            </p>
          )}
          {completedOrders.data?.data.map((order) => (
            <button
              key={order.id}
              type="button"
              onClick={() => setSelectedOrderId(order.id)}
              className={`flex w-full items-center justify-between border-b border-border px-3 py-2.5 text-left text-sm last:border-0 hover:bg-soft-green ${
                selectedOrderId === order.id ? "bg-soft-green" : ""
              }`}
            >
              <span className="text-text">
                #{order.id.slice(-8).toUpperCase()} &middot;{" "}
                {order.table?.tableNumber ?? order.orderType.replace("_", " ")}
              </span>
              <span className="font-medium text-text">{formatCurrency(Number(order.totalAmount))}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            onClick={handleClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={!selectedOrderId}
            isLoading={createInvoice.isPending}
            onClick={() => void handleSubmit()}
            className="w-auto px-4"
          >
            Create invoice
          </Button>
        </div>
      </div>
    </Modal>
  );
};
