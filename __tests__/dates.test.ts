import { addDays, daysBetween, formatRange, isISODate, tripDays, tripStatus } from "@/lib/dates";

describe("trip date helpers", () => {
  it("lists every day of a trip, including month and year boundaries", () => {
    expect(tripDays("2026-12-30", "2027-01-02")).toEqual(["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
    expect(tripDays("2027-02-27", "2027-03-01")).toHaveLength(3);
    expect(tripDays("2026-12-10", "2026-12-09")).toEqual([]);
  });

  it("counts days and shifts dates", () => {
    expect(daysBetween("2026-12-04", "2026-12-11")).toBe(7);
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(isISODate("2027-02-29")).toBe(false);
  });

  it("describes trip status relative to today", () => {
    expect(tripStatus("2026-12-11", "2026-12-15", "2026-12-04")).toBe("7 days left");
    expect(tripStatus("2026-12-05", "2026-12-08", "2026-12-04")).toBe("1 day left");
    expect(tripStatus("2026-12-01", "2026-12-08", "2026-12-04")).toBe("Happening now");
    expect(tripStatus("2026-11-01", "2026-11-05", "2026-12-04")).toBe("Past trip");
  });

  it("formats a date range", () => {
    expect(formatRange("2026-10-21", "2026-10-27")).toBe("Oct 21 – Oct 27");
  });
});
