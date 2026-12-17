const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** Values offered, and accepted by the server, when adding an activity. */
export const MONTHS = range(1, 12);
export const DAYS = range(1, 31);
export const YEARS = [2026, 2027];
export const START_HOURS = range(6, 23);
/** 24 is midnight at the end of the chosen day. */
export const END_HOURS = range(6, 24);
