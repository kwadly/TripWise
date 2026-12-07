import { formatMoney, summarizeExpenses } from "@/lib/budget";

const expenses = [
  { amount: 0.1, category: "food" },
  { amount: 0.2, category: "food" },
  { amount: 1200, category: "lodging" },
  { amount: 99.7, category: "transport" },
];

describe("budget summary", () => {
  it("totals expenses without floating point drift", () => {
    expect(summarizeExpenses(expenses, null).total).toBe(1300);
  });

  it("computes remaining budget and over-budget state", () => {
    expect(summarizeExpenses(expenses, 2000)).toMatchObject({ remaining: 700, overBudget: false });
    expect(summarizeExpenses(expenses, 1000)).toMatchObject({ remaining: -300, overBudget: true });
    expect(summarizeExpenses(expenses, null).remaining).toBeNull();
  });

  it("builds a category breakdown sorted by amount", () => {
    const { breakdown } = summarizeExpenses(expenses, null);
    expect(breakdown.map((b) => b.category)).toEqual(["lodging", "transport", "food"]);
    expect(breakdown[2].amount).toBe(0.3);
    expect(breakdown.reduce((sum, b) => sum + b.share, 0)).toBeCloseTo(1);
  });

  it("handles a trip with no expenses", () => {
    expect(summarizeExpenses([], 500)).toEqual({ total: 0, remaining: 500, overBudget: false, breakdown: [] });
    expect(formatMoney(1234.5)).toBe("EGP 1,234.50");
  });
});
