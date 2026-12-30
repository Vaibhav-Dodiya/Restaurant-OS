export type InvoiceStatus = "OPEN" | "PARTIALLY_PAID" | "PAID" | "VOID";
export type PaymentMethod = "CASH" | "CARD" | "UPI" | "WALLET";
export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";

export type InvoiceItem = {
  id: string;
  orderItemId: string;
  variantId: string;
  itemName: string;
  variantName: string;
  quantity: number;
  unitPrice: string;
  modifierAmount: string;
  lineSubtotal: string;
  lineTotal: string;
};

export type PaymentRecord = {
  id: string;
  invoiceId: string;
  amount: string;
  method: PaymentMethod;
  status: PaymentStatus;
  paidAt: string | null;
  recordedById: string;
  reference: string | null;
  createdAt: string;
};

export type Invoice = {
  id: string;
  orderId: string;
  discountId: string | null;
  taxId: string | null;
  invoiceNumber: string;
  status: InvoiceStatus;
  subtotal: string;
  taxAmount: string;
  discountAmount: string;
  totalAmount: string;
  amountPaid: string;
  amountDue: string;
  changeAmount: string;
  discountReason: string | null;
  taxRate: string | null;
  createdById: string;
  voidedById: string | null;
  voidedAt: string | null;
  voidReason: string | null;
  createdAt: string;
  updatedAt: string;
  taxableAmount: string;
  items: InvoiceItem[];
  payments: PaymentRecord[];
};

export type InvoiceSummary = {
  invoiceId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  subtotal: string;
  discountAmount: string;
  taxableAmount: string;
  taxAmount: string;
  totalAmount: string;
  paidAmount: string;
  outstandingAmount: string;
};

export type ListInvoicesParams = {
  page?: number;
  limit?: number;
  status?: InvoiceStatus;
  orderType?: "DINE_IN" | "TAKEAWAY" | "DELIVERY";
  orderId?: string;
  invoiceNumber?: string;
  from?: string;
  to?: string;
};

export type CreateInvoiceInput = {
  orderId: string;
};

export type RecordPaymentInput = {
  amount: string;
  method: PaymentMethod;
  idempotencyKey: string;
  reference?: string;
};

export type VoidInvoiceInput = {
  reason: string;
};
