import Calendar from "@/components/Calendar";
import { mockCalendars } from "@/mock/mockData";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-8">
      <h1 className="text-3xl font-bold">
        Welcome! Pick a calendar to see your upcoming activities.
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {mockCalendars.map((calendar) => (
          <Calendar key={calendar.id} calendar={calendar} />
        ))}
      </div>
    </main>
  );
}
