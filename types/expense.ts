export type Category =
  | "Food"
  | "Transport"
  | "Housing"
  | "Entertainment"
  | "Health"
  | "Shopping"
  | "Education"
  | "Other";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  date: string; // ISO date string
}

export const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Housing",
  "Entertainment",
  "Health",
  "Shopping",
  "Education",
  "Other",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: "#f59e0b",
  Transport: "#3b82f6",
  Housing: "#8b5cf6",
  Entertainment: "#ec4899",
  Health: "#10b981",
  Shopping: "#f97316",
  Education: "#06b6d4",
  Other: "#6b7280",
};
