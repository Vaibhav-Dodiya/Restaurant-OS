export type StaffRole = {
  id: string;
  name: string;
  description: string | null;
};

export type StaffMember = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  role: StaffRole;
};

export type ListStaffParams = {
  page?: number;
  limit?: number;
  search?: string;
  roleId?: string;
  isActive?: boolean;
};

export type CreateStaffInput = {
  name: string;
  email: string;
  password: string;
  roleId: string;
  phone?: string;
  isActive?: boolean;
};

export type UpdateStaffInput = {
  name?: string;
  email?: string;
  roleId?: string;
  phone?: string;
};
