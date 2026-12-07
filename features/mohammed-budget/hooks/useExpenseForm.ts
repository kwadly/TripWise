import { useState } from "react";
import type { ExpenseCategory } from "@/lib/budget";
import { tripDays } from "@/lib/dates";
import { hasErrors, validateExpense, type Errors } from "@/lib/validation";
import { useCurrentTrip } from "@/hooks/useTrips";

export function useExpenseForm() {
  const trip = useCurrentTrip();
  const days = trip.data ? tripDays(trip.data.start_date, trip.data.end_date) : [];
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory | null>(null);
  const [note, setNote] = useState("");
  const [spentOn, setSpentOn] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors<"amount" | "category" | "note">>({});
  const [formError, setFormError] = useState<string | null>(null);

  const save = async () => {
    const found = validateExpense({ amount, category, note });
    setErrors(found);
    if (!hasErrors(found)) setFormError("Saving expenses isn't connected yet");
  };

  const clear = (field: "amount" | "category" | "note") => setErrors((e) => ({ ...e, [field]: undefined }));

  return {
    editing: false,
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
    saving: false,
    save,
    remove: async () => {},
  };
}
