import { Suspense } from "react";
import { io } from "next/cache";
import ActivityBlock from "@/components/ActivityBlock";
import AddActivityButton from "@/components/AddActivityButton";
import CalendarNavBar from "@/components/CalendarNavBar";
import DaysRow from "@/components/DaysRow";
import HourColumn from "@/components/HourColumn";
import ViewToggle from "@/components/ViewToggle";
import { getBlockOpacities } from "@/lib/blockOpacity";
import { getCalendarWithActivities } from "@/lib/data";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const HOUR_MS = 60 * 60 * 1000;
/** Height of one hour row, in rem (matches `h-8`). */
const HOUR_HEIGHT = 2;
/** First hour shown in the table; earlier hours are hidden. */
const FIRST_HOUR = 6;
const HOURS = Array.from({ length: 24 - FIRST_HOUR }, (_, i) => FIRST_HOUR + i);
const LOCALE = "sr-Latn-RS";

const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

/** Monday 00:00 of the week that contains `date`. */
const startOfWeek = (date: Date) => {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });

async function WeekTable({ searchParams }: { searchParams: SearchParams }) {
  const { id, week } = await searchParams;
  const result = await getCalendarWithActivities(id);

  if (!result) {
    return <p>Calendar not found.</p>;
  }

  const { calendar, activities } = result;
  const opacities = getBlockOpacities(activities);

  // ?week=0 is the current week, -1 the previous one, 1 the next one...
  const weekOffset = typeof week === "string" ? Number.parseInt(week, 10) || 0 : 0;

  // The current time must be read at request time (Cache Components).
  await io();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monday = addDays(startOfWeek(today), weekOffset * 7);
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const sunday = days[6];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{calendar.name}</h1>
        <ViewToggle calendarId={calendar.id} active="week" />
      </div>

      <AddActivityButton calendarId={calendar.id} />

      <CalendarNavBar calendarId={calendar.id} weekOffset={weekOffset} from={monday} to={sunday} />

      <div className="overflow-x-auto">
        <div className="grid min-w-3xl grid-cols-[4rem_repeat(7,minmax(0,1fr))] border-l border-t border-gray-300">
          <DaysRow days={days} today={today} />
          <HourColumn hours={HOURS} />

          {/* One column per day, activities drawn as blocks on top of the hour rows. */}
          {days.map((dayStart) => {
            const dayEnd = addDays(dayStart, 1);
            const visibleStart = new Date(dayStart);
            visibleStart.setHours(FIRST_HOUR);

            return (
              <div key={dayStart.getTime()} className="relative">
                {HOURS.map((hour) => (
                  <div key={hour} className="h-8 border-b border-r border-gray-300" />
                ))}

                {activities
                  .filter((a) => a.startingAt < dayEnd && a.endingAt > visibleStart)
                  .map((activity) => {
                    // Clip activities to the visible part of this day.
                    const start = Math.max(activity.startingAt.getTime(), visibleStart.getTime());
                    const end = Math.min(activity.endingAt.getTime(), dayEnd.getTime());

                    return (
                      <ActivityBlock
                        key={activity.id}
                        activity={activity}
                        top={((start - visibleStart.getTime()) / HOUR_MS) * HOUR_HEIGHT}
                        height={((end - start) / HOUR_MS) * HOUR_HEIGHT}
                        opacity={opacities.get(activity.id) ?? 1}
                        timeLabel={`${formatTime(activity.startingAt)} – ${formatTime(activity.endingAt)}`}
                      />
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default function CalendarTablePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">
      {/* searchParams and the current time are request-time data, so with
          cacheComponents they must be read inside a Suspense boundary. */}
      <Suspense fallback={<p>Loading...</p>}>
        <WeekTable searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
