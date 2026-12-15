export type DateInput = Date | string;

const MS_PER_DAY = 86_400_000;
const ISO_DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Turns an input into a single number: that calendar day at UTC midnight.
 * Two values on the same calendar day give the same number, whatever their time
 * of day, so the difference below can never count a partial day.
 */
function toCalendarDay(value: DateInput): number {
  if (typeof value === "string") {
    const match = ISO_DATE_ONLY.exec(value.trim());
    if (match) {
      const [, year, month, day] = match;
      const utc = Date.UTC(Number(year), Number(month) - 1, Number(day));
      const check = new Date(utc);
      if (
        check.getUTCFullYear() !== Number(year) ||
        check.getUTCMonth() !== Number(month) - 1 ||
        check.getUTCDate() !== Number(day)
      ) {
        throw new Error(`Invalid date: ${value}`);
      }
      return utc;
    }
  }

  // Copy a Date so the caller's object is never mutated.
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${String(value)}`);
  }

  // Local calendar day, so a Date built in local time is read as the day the
  // user sees on their own clock.
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function daysOverdue(dueDate: DateInput, today: DateInput): number {
  const due = toCalendarDay(dueDate);
  const now = toCalendarDay(today);

  const days = Math.round((now - due) / MS_PER_DAY);

  // Not due yet, or due today: never negative.
  return days > 0 ? days : 0;
}
