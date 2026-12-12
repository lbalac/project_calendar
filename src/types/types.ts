// Drizzle's `uuid()` column is inferred as `string` in TypeScript,
// and `timestamp()` columns (default mode) are inferred as `Date`.
export type Uuid = string;

export type CalendarDto = {
  id: Uuid;
  name: string;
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
