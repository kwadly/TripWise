import { useMemo, useState } from "react";
import { summarizeExpenses } from "@/lib/budget";
import { listExpenses, setBudget } from "@/services/expenseService";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { useCurrentTrip, useTripId } from "@/hooks/useTrips";

export function useBudget() {
  const tripId = useTripId();
  const trip = useCurrentTrip();
  const expenses = useFetch(() => listExpenses(tripId), [tripId], {
    enabled: !!tripId,
    refreshOn: ["expenses"],
  });
  const [sort, setSort] = useState<"date" | "amount">("date");
  const [savingBudget, setSavingBudget] = useState(false);

  const list = useMemo(
    () => [...(expenses.data ?? [])].sort((a, b) => (sort === "amount" ? b.amount - a.amount : 0)),
    [expenses.data, sort],
  );

  async function saveBudget(amount: number | null) {
    try {
      setSavingBudget(true);
      await setBudget(tripId, amount);
      refresh("trips");
    } finally {
      setSavingBudget(false);
    }
  }

  return {
    tripId,
    budget: trip.data?.budget ?? null,
    summary: summarizeExpenses(expenses.data ?? [], trip.data?.budget ?? null),
    expenses: list,
    loading: expenses.loading,
    error: expenses.error,
    retry: expenses.reload,
    sort,
    toggleSort: () => setSort((s) => (s === "date" ? "amount" : "date")),
    saveBudget,
    savingBudget,
  };
}