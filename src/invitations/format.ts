import type { Couple } from "./types";

/** Date parts in the couple's time zone, so server and browser always agree. */
export function dateParts(c: Couple) {
  const d = new Date(c.date);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: c.timeZone, ...o }).format(d);
  return {
    weekday: f({ weekday: "long" }),
    month: f({ month: "long" }),
    day: f({ day: "numeric" }),
    year: f({ year: "numeric" }),
    time: f({ hour: "numeric", minute: "2-digit" }),
    /** 02.14.2027 */
    short: f({ month: "2-digit", day: "2-digit", year: "numeric" }).replaceAll("/", "."),
  };
}

export const initials = (c: Couple) => `${c.partner1.first[0]}${c.partner2.first[0]}`;
