type Props = {
  /** The days of the shown week, each at 00:00. */
  days: Date[];
  /** Today at 00:00; its cell is highlighted. */
  today: Date;
};

const LOCALE = "sr-Latn-RS";

/**
 * Header row of the week table: an empty corner above the hour column,
 * then one cell per day. Returns a fragment so the cells sit directly
 * in the parent grid.
 */
export default function DaysRow({ days, today }: Props) {
  return (
    <>
      <div className="border-b border-r border-gray-300" />
      {days.map((day) => {
        const isToday = day.getTime() === today.getTime();
        return (
          <div
            key={day.getTime()}
            className={`border-b border-r border-gray-300 p-2 text-center text-sm font-semibold ${isToday ? "bg-blue-100" : ""}`}
          >
            <div className="capitalize">{day.toLocaleDateString(LOCALE, { weekday: "short" })}</div>
            <div>{day.toLocaleDateString(LOCALE, { day: "numeric", month: "numeric" })}</div>
          </div>
        );
      })}
    </>
  );
}
