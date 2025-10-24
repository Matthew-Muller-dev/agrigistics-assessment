export interface UserEarnings {
  id: number;
  name: string;
  description: string;
  type: string;
  quantity: number;
  rate: number | null;
  hasError?: boolean;
}