"use server";

import { refresh } from "next/cache";
import { db } from "@/db";
import { activitiesTable } from "@/db/schema";
import { DAYS, END_HOURS, MONTHS, START_HOURS, YEARS } from "@/lib/activityOptions";
import { getCalendar } from "@/lib/data";
import { validateName } from "@/lib/validateName";
import type { Uuid } from "@/types/types";

type NewActivity = {
  name: string;
  day: number;
  month: number;
  year: number;
  startHour: number;
  endHour: number;
};

/** Adds an activity to a calendar of the logged-in user. Returns an error message, or null on success. */
export async function createActivity(
  calendarId: Uuid,
  { name, day, month, year, startHour, endHour }: NewActivity,
): Promise<string | null> {
  // Redirects to /login if logged out; null if the calendar isn't the user's.
  const calendar = await getCalendar(calendarId);
  if (!calendar) return "Calendar not found.";

  const trimmedName = typeof name === "string" ? name.trim() : "";
  const nameError = validateName(trimmedName);
  if (nameError) return nameError;

  if (
    !DAYS.includes(day) ||
    !MONTHS.includes(month) ||
    !YEARS.includes(year) ||
    !START_HOURS.includes(startHour) ||
    !END_HOURS.includes(endHour)
  ) {
    return "Invalid date or time.";
  }

  // Date rolls nonexistent days over into the next month (30 Feb -> 2 Mar).
  if (new Date(year, month - 1, day).getDate() !== day) {
    return "This date does not exist.";
  }
  if (endHour <= startHour) return "End time must be after start time.";

  const startingAt = new Date(year, month - 1, day, startHour);
  // Hour 24 becomes midnight of the next day.
  const endingAt = new Date(year, month - 1, day, endHour);
  if (startingAt < new Date()) return "The activity can't start in the past.";

  try {
    await db
      .insert(activitiesTable)
      .values({ name: trimmedName, startingAt, endingAt, calendarId: calendar.id });
  } catch (error) {
    console.error("Creating activity failed:", error);
    return "Activity could not be created. Please try again.";
  }

  refresh();
  return null;
}
