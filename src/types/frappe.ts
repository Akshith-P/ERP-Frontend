export interface User {
  employee_id?: string;
  name: string;
  full_name: string;
  email: string;
  roles: string[];
  division?: string;
}