import type { DueDate } from "@/content/due-dates";

/** Today's date in India as YYYY-MM-DD. */
export const todayInIndia = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);

/** Dates from today onwards, grouped by month in date order. */
export function upcomingByMonth(list: DueDate[], today: string) {
  const months = new Map<string, DueDate[]>();
  for (const item of list.filter((d) => d.date >= today).sort((a, b) => a.date.localeCompare(b.date))) {
    const key = item.date.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), item]);
  }
  return [...months].map(([key, items]) => ({ key, items }));
}
