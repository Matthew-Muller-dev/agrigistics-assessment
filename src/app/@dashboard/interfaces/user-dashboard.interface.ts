import { UserEarnings } from "./user-earnings.interface";

export interface UserDashboard {
  id: string;
  number: string;
  name: string;
  team: string;
  totalEarnings: number;
  totalDeductions: number;
  netTotal: number;
  uif: number;
  paye: number;
  earnings: UserEarnings[];
}

