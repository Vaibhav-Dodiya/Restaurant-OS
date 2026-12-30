export type Role = {
  id: string;
  name: string;
  description: string | null;
};

export type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  role: Role;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginResult = {
  employee: Employee;
  accessToken: string;
};
