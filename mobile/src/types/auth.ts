export type StaffUser = {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  profile?: {
    role: string;
    department: string;
    employee_code: string;
    full_name: string;
  };
};

export type LoginResponse = {
  access: string;
  refresh: string;
  user: StaffUser;
};
