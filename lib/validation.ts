import { daysBetween, isISODate, toISODate } from "@/lib/dates";

export type Errors<K extends string> = Partial<Record<K, string>>;

export const hasErrors = (errors: Errors<string>) => Object.values(errors).some(Boolean);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MAX_TRIP_DAYS = 60;

export function validateTrip(
  { destination, startDate, endDate }: { destination: string; startDate: string; endDate: string },
  today = toISODate(new Date()),
) {
  const errors: Errors<"destination" | "startDate" | "endDate"> = {};
  const name = destination.trim();
  if (name.length < 2) errors.destination = "Choose where you're going";
  else if (name.length > 80) errors.destination = "Destination name is too long";
  if (!isISODate(startDate)) errors.startDate = "Pick a start date";
  else if (daysBetween(today, startDate) < 0) errors.startDate = "Start date can't be in the past";
  if (!isISODate(endDate)) errors.endDate = "Pick an end date";
  else if (!errors.startDate && daysBetween(startDate, endDate) < 0) errors.endDate = "End date must be after the start date";
  else if (!errors.startDate && daysBetween(startDate, endDate) >= MAX_TRIP_DAYS)
    errors.endDate = `Trips can be at most ${MAX_TRIP_DAYS} days`;
  return errors;
}

export function parseAmount(input: string) {
  const cleaned = input.replace(/,/g, "").trim();
  return /^\d+(\.\d{1,2})?$/.test(cleaned) ? Number(cleaned) : NaN;
}

export function validateExpense({ amount, category, note }: { amount: string; category: string | null; note: string }) {
  const errors: Errors<"amount" | "category" | "note"> = {};
  const value = parseAmount(amount);
  if (!amount.trim()) errors.amount = "Enter an amount";
  else if (Number.isNaN(value)) errors.amount = "Use numbers only, up to 2 decimals";
  else if (value <= 0) errors.amount = "Amount must be more than 0";
  else if (value > 10_000_000) errors.amount = "That amount is too large";
  if (!category) errors.category = "Pick a category";
  if (note.length > 120) errors.note = "Keep the note under 120 characters";
  return errors;
}

export function validateBudget(input: string) {
  const value = parseAmount(input);
  if (!input.trim()) return "Enter a budget";
  if (Number.isNaN(value)) return "Use numbers only, up to 2 decimals";
  if (value <= 0) return "Budget must be more than 0";
  return undefined;
}

export function validateAuth(
  { email, password, fullName, confirm }: { email: string; password: string; fullName?: string; confirm?: string },
  mode: "login" | "signup",
) {
  const errors: Errors<"email" | "password" | "fullName" | "confirm"> = {};
  if (!EMAIL.test(email.trim())) errors.email = "Enter a valid email address";
  if (password.length < 6) errors.password = "Password must be at least 6 characters";
  if (mode === "signup") {
    if ((fullName ?? "").trim().length < 2) errors.fullName = "Enter your name";
    if (confirm !== password) errors.confirm = "Passwords don't match";
  }
  return errors;
}

export function validateGuide({ title, description, photo }: { title: string; description: string; photo: unknown }) {
  const errors: Errors<"title" | "description" | "photo"> = {};
  const value = title.trim();
  if (value.length < 3) errors.title = "Title must be at least 3 characters";
  else if (value.length > 80) errors.title = "Title must be under 80 characters";
  if (description.trim().length < 10) errors.description = "Description must be at least 10 characters";
  if (!photo) errors.photo = "Add a photo from your trip";
  return errors;
}
