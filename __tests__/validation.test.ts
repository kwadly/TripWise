import { hasErrors, validateAuth, validateExpense, validateGuide, validateTrip } from "@/lib/validation";

const TODAY = "2026-12-04";

describe("trip form validation", () => {
  it("accepts a valid trip", () => {
    expect(validateTrip({ destination: "Cairo", startDate: "2026-12-10", endDate: "2026-12-14" }, TODAY)).toEqual({});
  });

  it("rejects a missing destination and past start date", () => {
    const errors = validateTrip({ destination: " ", startDate: "2026-12-01", endDate: "2026-12-05" }, TODAY);
    expect(errors.destination).toBe("Choose where you're going");
    expect(errors.startDate).toBe("Start date can't be in the past");
  });

  it("rejects an end date before the start date", () => {
    const errors = validateTrip({ destination: "Rome", startDate: "2026-12-10", endDate: "2026-12-08" }, TODAY);
    expect(errors.endDate).toBe("End date must be after the start date");
  });

  it("rejects trips longer than 60 days and impossible dates", () => {
    expect(validateTrip({ destination: "Rome", startDate: "2026-12-10", endDate: "2027-03-01" }, TODAY).endDate).toMatch(/at most 60/);
    expect(validateTrip({ destination: "Rome", startDate: "2026-02-30", endDate: "2026-03-02" }, TODAY).startDate).toBe("Pick a start date");
  });
});

describe("expense and auth form validation", () => {
  it("validates amount format and category", () => {
    expect(validateExpense({ amount: "", category: null, note: "" })).toEqual({ amount: "Enter an amount", category: "Pick a category" });
    expect(validateExpense({ amount: "12.345", category: "food", note: "" }).amount).toBe("Use numbers only, up to 2 decimals");
    expect(validateExpense({ amount: "0", category: "food", note: "" }).amount).toBe("Amount must be more than 0");
    expect(hasErrors(validateExpense({ amount: "1,250.50", category: "food", note: "Dinner" }))).toBe(false);
  });

  it("validates sign-up fields", () => {
    const errors = validateAuth({ email: "bad", password: "123", fullName: "", confirm: "1234" }, "signup");
    expect(Object.keys(errors).sort()).toEqual(["confirm", "email", "fullName", "password"]);
    expect(validateAuth({ email: "a@b.co", password: "secret1" }, "login")).toEqual({});
  });
});

describe("guide form validation", () => {
  it("accepts a guide with a title, description and photo", () => {
    expect(validateGuide({ title: "A day in Cairo", description: "Tower views and old markets", photo: { uri: "cover.jpg" } })).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateGuide({ title: "", description: " ", photo: null });
    expect(Object.keys(errors).sort()).toEqual(["description", "photo", "title"]);
  });
});
