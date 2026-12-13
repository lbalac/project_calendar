import Link from "next/link";
import type { Uuid } from "@/types/types";

type Props = {
  calendarId: Uuid;
  /** 0 is the current week, -1 the previous one, 1 the next one... */
  weekOffset: number;
  /** First and last day of the shown week. */
  from: Date;
  to: Date;
};

const LOCALE = "sr-Latn-RS";

export default function CalendarNavBar({ calendarId, weekOffset, from, to }: Props) {
  const weekHref = (offset: number) => `/calendar/table?id=${calendarId}&week=${offset}`;

  return (
    <div className="flex items-center justify-between gap-4">
      <Link href={weekHref(weekOffset - 1)} className="rounded-md border-2 border-gray-300 px-3 py-1 hover:bg-gray-100">
        ← Previous week
      </Link>
      <span className="font-semibold">
        {from.toLocaleDateString(LOCALE)} – {to.toLocaleDateString(LOCALE)}
      </span>
      <Link href={weekHref(weekOffset + 1)} className="rounded-md border-2 border-gray-300 px-3 py-1 hover:bg-gray-100">
        Next week →
      </Link>
    </div>
  );
}
