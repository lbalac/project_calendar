import type { ActivityDto, CalendarDto } from "@/types/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

// Today at 00:00, so activity times land on whole hours.
const today = new Date();
today.setHours(0, 0, 0, 0);

/** Date that is `days` days and `hours` hours after today at 00:00. */
const at = (days: number, hours: number) =>
  new Date(today.getTime() + days * DAY + hours * HOUR);

export const mockCalendars: CalendarDto[] = [
  {
    id: "3f2b8c1e-6a4d-4e7f-9b21-5c8d0a1e2f34",
    name: "faks",
    color: null,
    createdAt: at(-30, 10),
  },
  {
    id: "a7d9e4b2-1c3f-4a5e-8d6b-9f0e2c4a6b81",
    name: "posao",
    color: null,
    createdAt: at(-20, 9),
  },
];

const [faks, posao] = mockCalendars;

export const mockActivities: ActivityDto[] = [
  {
    id: "c1e5a7b9-2d4f-4b6a-8c0e-1f3a5b7d9e02",
    name: "Predavanje iz ITEH",
    createdAt: at(-5, 12),
    startingAt: at(1, 10),
    endingAt: at(1, 13),
    fromCalendar: faks,
  },
  {
    id: "d2f6b8c0-3e5a-4c7b-9d1f-2a4b6c8e0f13",
    name: "Sastanak tima",
    createdAt: at(-3, 15),
    startingAt: at(2, 9),
    endingAt: at(2, 11),
    fromCalendar: posao,
  },
  {
    id: "e3a7c9d1-4f6b-4d8c-8e2a-3b5c7d9f1a24",
    name: "Vežbe iz baza podataka",
    createdAt: at(-4, 18),
    startingAt: at(3, 14),
    endingAt: at(3, 16),
    fromCalendar: faks,
  },
  {
    id: "f4b8d0e2-5a7c-4e9d-9f3b-4c6d8e0a2b35",
    name: "Code review",
    createdAt: at(-1, 11),
    startingAt: at(5, 13),
    endingAt: at(5, 14),
    fromCalendar: posao,
  },
  {
    id: "a5c9e1f3-6b8d-4f0e-8a4c-5d7e9f1b3c46",
    name: "Kolokvijum",
    createdAt: at(-7, 8),
    startingAt: at(6, 12),
    endingAt: at(6, 15),
    fromCalendar: faks,
  },
];
