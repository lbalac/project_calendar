// Drizzle's `uuid()` column is inferred as `string` in TypeScript,
// and `timestamp()` columns (default mode) are inferred as `Date`.
export type Uuid = string;

export type CalendarDto = {
  id: Uuid;
  name: string;
  /** Hex value, e.g. "#ef4444"; null if no color was picked. */
  color: string | null;
  createdAt: Date;
};

export type ActivityDto = {
  id: Uuid;
  name: string;
  createdAt: Date;
  startingAt: Date;
  endingAt: Date;
  fromCalendar: CalendarDto;
};
