import { Suspense } from "react";
import Activity from "@/components/Activity";
import ViewToggle from "@/components/ViewToggle";
import { mockActivities, mockCalendars } from "@/mock/mockData";
import { CalendarDto } from "@/types/types";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;
type Props = {calendar: CalendarDto};

async function CalendarActivities({ searchParams }: { searchParams: SearchParams }) {
  const { id } = await searchParams;
  const calendar = mockCalendars.find((c) => c.id === id);

  if (!calendar) {
    return <p>Calendar not found.</p>;
  }

  const activities = mockActivities
    .filter((a) => a.fromCalendar.id === calendar.id)
    .sort((a, b) => a.startingAt.getTime() - b.startingAt.getTime());

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{calendar.name}</h1>
        <ViewToggle calendarId={calendar.id} active="list" />
      </div>
      <div className="flex flex-col gap-4">
        {activities.map((activity) => (
          <Activity key={activity.id} activity={activity} />
        ))}
      </div>
    </>
  );
}

export default function CalendarPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-8">
      {/* Reading searchParams is request-time data, so with cacheComponents
          it must be inside a Suspense boundary. */}
      <Suspense fallback={<p>Loading...</p>}>
        <CalendarActivities searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
