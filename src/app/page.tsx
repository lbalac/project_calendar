import { Suspense } from "react";
import Calendar from "@/components/Calendar";
import NewCalendarButton from "@/components/NewCalendarButton";
import { getCalendars } from "@/lib/data";

async function CalendarGrid() {
  const calendars = await getCalendars();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {calendars.map((calendar) => (
        <Calendar key={calendar.id} calendar={calendar} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-8">
      <h1 className="text-3xl font-bold">
        Welcome! Pick a calendar to see your upcoming activities.
      </h1>

      <NewCalendarButton />

      {/* The session cookie is request-time data, so with cacheComponents
          it must be read inside a Suspense boundary. */}
      <Suspense fallback={<p>Loading...</p>}>
        <CalendarGrid />
      </Suspense>
    </main>
  );
}
