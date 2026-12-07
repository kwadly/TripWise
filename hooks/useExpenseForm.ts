import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { confirm } from "@/components/ui/notify";
import type { ExpenseCategory } from "@/lib/budget";
import { toISODate, tripDays } from "@/lib/dates";
import { errorMessage } from "@/lib/errors";
import { hasErrors, parseAmount, validateExpense, type Errors } from "@/lib/validation";
import { useFetch } from "@/hooks/useFetch";
import { useCurrentTrip, useTripId } from "@/hooks/useTrips";
import { refresh } from "@/hooks/useRefreshStore";
import { addExpense, getExpense, removeExpense, updateExpense } from "@/services/expenseService";

export function useExpenseForm() {
  const tripId = useTripId();
  const { expenseId } = useLocalSearchParams<{ expenseId?: string }>();
  const trip = useCurrentTrip();
  const existing = useFetch(() => getExpense(expenseId!), [expenseId], { enabled: !!expenseId });
  const days = trip.data ? tripDays(trip.data.start_date, trip.data.end_date) : [];
  const today = toISODate(new Date());

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory | null>(null);
  const [note, setNote] = useState("");
  const [spentOn, setSpentOn] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errors, setErrors] = useState<Errors<"amount" | "category" | "note">>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (existing.data && !loaded) {
    setLoaded(true);
    setAmount(String(existing.data.amount));
    setCategory(existing.data.category as ExpenseCategory);
    setNote(existing.data.note ?? "");
    setSpentOn(existing.data.spent_on);
  }

  const done = () => {
    refresh("expenses");
    router.back();
  };

  const save = async () => {
    const found = validateExpense({ amount, category, note });
    setErrors(found);
    setFormError(null);
    if (hasErrors(found)) return;
    const input = {
      amount: parseAmount(amount),
      category: category!,
      note,
      spentOn: spentOn ?? (days.includes(today) ? today : (days[0] ?? today)),
    };
    try {
      setSaving(true);
      await (expenseId ? updateExpense(expenseId, input) : addExpense(tripId, input));
      done();
    } catch (e) {
      setFormError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!(await confirm("Delete this expense?", "It will be removed from your trip total.", "Delete"))) return;
    try {
      await removeExpense(expenseId!);
      done();
    } catch (e) {
      setFormError(errorMessage(e));
    }
  };

  const clear = (field: "amount" | "category" | "note") =>
    setErrors((e) => ({ ...e, [field]: undefined }));

  return {
    editing: !!expenseId,
    days,
    amount,
    setAmount: (v: string) => (setAmount(v), clear("amount")),
    category,
    setCategory: (c: ExpenseCategory) => (setCategory(c), clear("category")),
    note,
    setNote: (v: string) => (setNote(v), clear("note")),
    spentOn,
    setSpentOn,
    errors,
    formError,
    saving,
    save,
    remove,
  };
}