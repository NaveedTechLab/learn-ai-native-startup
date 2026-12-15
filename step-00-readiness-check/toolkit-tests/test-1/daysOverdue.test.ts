import { describe, expect, it } from "vitest";
import { daysOverdue } from "./daysOverdue";

describe("daysOverdue", () => {
  it("returns 0 when today is before dueDate or on the same calendar day", () => {
    expect(daysOverdue("2026-12-20", "2026-12-15")).toBe(0);
    expect(daysOverdue("2026-12-15", "2026-12-15")).toBe(0);
  });

  it("returns positive whole days when dueDate is in the past relative to today", () => {
    expect(daysOverdue("2026-12-10", "2026-12-15")).toBe(5);
    expect(daysOverdue(new Date(2026, 11, 14, 23, 30), new Date(2026, 11, 15, 0, 15))).toBe(1);
  });

  it("throws an error when either dueDate or today is invalid", () => {
    expect(() => daysOverdue("not-a-date", "2026-12-15")).toThrow();
    expect(() => daysOverdue("2026-12-15", "invalid-date")).toThrow();
  });
});
