export type TableStatus = "AVAILABLE" | "OCCUPIED" | "RESERVED" | "CLEANING";

export type DiningTable = {
  id: string;
  tableNumber: string;
  floor: string | null;
  capacity: number;
  status: TableStatus;
  createdAt: string;
  updatedAt: string;
};

export type ListTablesParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: TableStatus;
  floor?: string;
};

export type CreateTableInput = {
  tableNumber: string;
  floor?: string;
  capacity: number;
};

export type UpdateTableInput = Partial<CreateTableInput>;
