import type { CategoryType } from './category';

export interface Transaction {
  id: string;
  amount: number;
  type: CategoryType;
  categoryId: string;
  date: string;
  description?: string;
  createdAt: string;
}
