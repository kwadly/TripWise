import { useState } from "react";
import { summarizeExpenses } from "@/lib/budget";
import type { Expense } from "@/lib/types";
import { useCurrentTrip, useTripId } from "@/hooks/useTrips";

export function useBudget() {
  const tripId = useTripId();
  const trip = useCurrentTrip();
  const [sort, setSort] = useState<"date" | "amount">("date");
  const expenses: Expense[] = [];

  async function saveBudget(amount: number | null) {
    throw new Error(`Saving the budget isn't connected yet (${amount ?? "none"})`);
  }

  return {
    tripId,
    budget: trip.data?.budget ?? null,
    summary: summarizeExpenses(expenses, trip.data?.budget ?? null),
    expenses,
    loading: false,
    error: null,
    retry: () => {},
    sort,
    toggleSort: () => setSort((s) => (s === "date" ? "amount" : "date")),
    saveBudget,
    savingBudget: false,
  };
}
