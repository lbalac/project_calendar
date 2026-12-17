import Link from "next/link";
import type { CalendarDto } from "@/types/types";

export default function Calendar({ calendar }: { calendar: CalendarDto }) {
  return (
    <div>
      <Link
        href={`/calendar?id=${calendar.id}`}
        style={{ borderColor: calendar.color ?? "#000000" }}
        className="flex h-28 items-center justify-center rounded-lg border-2 border-solid text-xl font-semibold transition hover:bg-gray-100"
      >
        {calendar.name}
      </Link>
    </div>
  );
}
