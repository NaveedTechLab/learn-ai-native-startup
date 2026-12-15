export type MonthTotal = { month: string; total: number };

export type BankLine = { date: string; description: string; amount: number };

export function parseBankLine(line: string): BankLine {
  const [date, description, amount] = line.split(",");
  return { date, description, amount: Number(amount) };
}

export function monthOf(date: string): string {
  return date.slice(0, 7);
}

export function totalByMonth(csv: string): MonthTotal[] {
  const totals = new Map<string, number>();

  for (const line of csv.split("\n")) {
    if (!line.trim()) continue;
    const parsed = parseBankLine(line);
    const month = monthOf(parsed.date);
    totals.set(month, (totals.get(month) ?? 0) + parsed.amount);
  }

  const rows: MonthTotal[] = [];
  for (const [month, total] of totals) {
    rows.push({ month, total });
  }

  return rows.sort((a, b) => a.month.localeCompare(b.month));
}

export function formatTotals(rows: MonthTotal[]): string {
  const lines: string[] = [];
  for (const row of rows) {
    lines.push(`${row.month}: ${row.total.toFixed(2)}`);
  }
  return lines.join("\n");
}

export async function totalByMonthFromFile(
  read: (path: string) => Promise<string>,
  path: string,
): Promise<MonthTotal[]> {
  const csv = await read(path);
  return totalByMonth(csv);
}
