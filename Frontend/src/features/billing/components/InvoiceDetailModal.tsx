import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { formatCurrency } from "@/lib/currency";

import { useInvoiceQuery, useRecordPayment, useVoidInvoice } from "../hooks/useBilling";
import type { PaymentMethod } from "../types/billing.types";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";

const PAYMENT_METHODS: PaymentMethod[] = ["CASH", "CARD", "UPI", "WALLET"];

type InvoiceDetailModalProps = {
  invoiceId: string | null;
  onClose: () => void;
};

export const InvoiceDetailModal = ({ invoiceId, onClose }: InvoiceDetailModalProps) => {
  const { employee } = useAuth();
  const canRecordPayment = hasPermission(employee?.role.name, "billing.generate");
  const canVoid = hasPermission(employee?.role.name, "billing.voidDiscount");

  const { data: invoice, isLoading } = useInvoiceQuery(invoiceId);
  const recordPayment = useRecordPayment(invoiceId ?? "");
  const voidInvoice = useVoidInvoice(invoiceId ?? "");

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("CASH");
  const [reference, setReference] = useState("");
  const [voidOpen, setVoidOpen] = useState(false);
  const [voidReason, setVoidReason] = useState("");

  const amountDue = invoice ? Number(invoice.amountDue) : 0;

  const handleRecordPayment = async () => {
    const numericAmount = Number(amount);

    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }

    await recordPayment.mutateAsync({
      amount,
      method,
      idempotencyKey: crypto.randomUUID(),
      reference: reference || undefined,
    });

    setAmount("");
    setReference("");
  };

  return (
    <>
      <Modal
        open={Boolean(invoiceId)}
        onClose={onClose}
        title={invoice ? `Invoice ${invoice.invoiceNumber}` : "Invoice"}
        size="lg"
      >
        {isLoading && <p className="text-sm text-text-secondary">Loading invoice...</p>}

        {invoice && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div>
                <p className="text-text-secondary">Status</p>
                <InvoiceStatusBadge status={invoice.status} />
              </div>
              <div>
                <p className="text-text-secondary">Total</p>
                <p className="font-medium text-text">{formatCurrency(Number(invoice.totalAmount))}</p>
              </div>
              <div>
                <p className="text-text-secondary">Paid</p>
                <p className="font-medium text-text">{formatCurrency(Number(invoice.amountPaid))}</p>
              </div>
              <div>
                <p className="text-text-secondary">Due</p>
                <p className="font-medium text-text">{formatCurrency(Number(invoice.amountDue))}</p>
              </div>
            </div>

            <div className="rounded-card border border-border">
              {invoice.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-border px-3 py-2.5 text-sm last:border-0"
                >
                  <span className="text-text">
                    {item.quantity}&times; {item.itemName} ({item.variantName})
                  </span>
                  <span className="font-medium text-text">{formatCurrency(Number(item.lineTotal))}</span>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-text-secondary">Payment history</p>
              {invoice.payments.length === 0 ? (
                <p className="text-sm text-text-secondary">No payments recorded yet.</p>
              ) : (
                <div className="rounded-card border border-border">
                  {invoice.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between border-b border-border px-3 py-2 text-sm last:border-0"
                    >
                      <span className="text-text">
                        {payment.method}
                        {payment.reference ? ` · ${payment.reference}` : ""}
                      </span>
                      <span className="font-medium text-text">{formatCurrency(Number(payment.amount))}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {canRecordPayment && invoice.status !== "PAID" && invoice.status !== "VOID" && (
              <div className="rounded-card border border-border p-3">
                <p className="mb-2 text-xs font-medium text-text-secondary">Record payment</p>
                <div className="flex flex-wrap items-end gap-3">
                  <TextField
                    label="Amount"
                    type="number"
                    min={0}
                    max={amountDue}
                    step="0.01"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    className="w-32"
                  />
                  <Select
                    label="Method"
                    value={method}
                    onChange={(event) => setMethod(event.target.value as PaymentMethod)}
                    className="w-32"
                  >
                    {PAYMENT_METHODS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                  <TextField
                    label="Reference (optional)"
                    value={reference}
                    onChange={(event) => setReference(event.target.value)}
                    className="w-40"
                  />
                  <Button
                    type="button"
                    disabled={amountDue <= 0}
                    isLoading={recordPayment.isPending}
                    onClick={() => void handleRecordPayment()}
                    className="w-auto px-4"
                  >
                    Record
                  </Button>
                </div>
              </div>
            )}

            {canVoid && invoice.status === "OPEN" && (
              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={() => setVoidOpen(true)}
                  className="w-auto border border-red-200 bg-surface px-4 text-red-600 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-500/10"
                >
                  Void invoice
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={voidOpen}
        onClose={() => setVoidOpen(false)}
        title="Void this invoice?"
        description="This cannot be undone."
        size="sm"
      >
        <div className="flex flex-col gap-4">
          <Textarea
            label="Reason"
            value={voidReason}
            onChange={(event) => setVoidReason(event.target.value)}
            placeholder="Why is this invoice being voided?"
          />
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              onClick={() => setVoidOpen(false)}
              className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={!voidReason.trim()}
              isLoading={voidInvoice.isPending}
              onClick={() =>
                voidInvoice.mutate(
                  { reason: voidReason },
                  {
                    onSuccess: () => {
                      setVoidOpen(false);
                      setVoidReason("");
                    },
                  }
                )
              }
              className="w-auto bg-red-600 px-4 hover:bg-red-700"
            >
              Void invoice
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
