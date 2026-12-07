import { supabase, unwrap } from "@/lib/supabase";
import type { ExpenseCategory } from "@/lib/budget";

export const listExpenses = async (tripId: string) =>
  unwrap(
    await supabase
      .from("expenses")
      .select("*")
      .eq("trip_id", tripId)
      .order("spent_on", { ascending: false })
      .order("created_at", { ascending: false }),
  );

type ExpenseInput = { amount: number; category: ExpenseCategory; note: string; spentOn: string };

const toColumns = (input: ExpenseInput) => ({
  amount: input.amount,
  category: input.category,
  note: input.note.trim() || null,
  spent_on: input.spentOn,
});

export const getExpense = async (id: string) =>
  unwrap(await supabase.from("expenses").select("*").eq("id", id).single());

export const addExpense = async (tripId: string, input: ExpenseInput) =>
  unwrap(await supabase.from("expenses").insert({ ...toColumns(input), trip_id: tripId }));

export const updateExpense = async (id: string, input: ExpenseInput) =>
  unwrap(await supabase.from("expenses").update(toColumns(input)).eq("id", id));

export const setBudget = async (tripId: string, budget: number | null) =>
  unwrap(await supabase.from("trips").update({ budget }).eq("id", tripId));

export const removeExpense = async (id: string) =>
  unwrap(await supabase.from("expenses").delete().eq("id", id));