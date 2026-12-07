export const EXPENSE_CATEGORIES = [
  { id: "flights", label: "Flights", icon: "airplane" },
  { id: "lodging", label: "Lodging", icon: "bed" },
  { id: "food", label: "Food", icon: "restaurant" },
  { id: "transport", label: "Transport", icon: "car" },
  { id: "activities", label: "Activities", icon: "ticket" },
  { id: "shopping", label: "Shopping", icon: "bag-handle" },
  { id: "other", label: "Other", icon: "ellipsis-horizontal-circle" },
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number]["id"];

export const categoryOf = (id: string) => EXPENSE_CATEGORIES.find((c) => c.id === id) ?? EXPENSE_CATEGORIES[6];

const toCents = (n: number) => Math.round(n * 100);

export function summarizeExpenses(expenses: { amount: number; category: string }[], budget: number | null) {
  const totalCents = expenses.reduce((sum, e) => sum + toCents(Number(e.amount)), 0);
  const byCategory = new Map<string, number>();
  for (const e of expenses) byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + toCents(Number(e.amount)));
  const total = totalCents / 100;
  return {
    total,
    remaining: budget == null ? null : (toCents(budget) - totalCents) / 100,
    overBudget: budget != null && totalCents > toCents(budget),
    breakdown: [...byCategory]
      .map(([category, cents]) => ({ category, amount: cents / 100, share: totalCents ? cents / totalCents : 0 }))
      .sort((a, b) => b.amount - a.amount),
  };
}

export const formatMoney = (n: number) =>
  `EGP ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
