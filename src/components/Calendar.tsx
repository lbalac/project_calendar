import Link from "next/link";
import type { CalendarDto } from "@/types/types";

export default function Calendar({ calendar }: { calendar: CalendarDto }) {
  return (
    <div>
      <Link
        href={`/calendar?id=${calendar.id}`}
        className="flex h-28 items-center justify-center rounded-lg border-2 border-gray-300 text-xl font-semibold transition hover:border-gray-500 hover:bg-gray-100"
      >
        {calendar.name}
      </Link>
    </div>
  );
}
