import "server-only";

import { and, asc, eq } from "drizzle-orm";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/db";
import { activitiesTable, calendarsTable } from "@/db/schema";
import { AUTH_COOKIE, verifyAuthToken } from "@/lib/auth";
import type { ActivityDto, CalendarDto, Uuid } from "@/types/types";

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

const calendarColumns = {
  id: calendarsTable.id,
  name: calendarsTable.name,
  color: calendarsTable.color,
  createdAt: calendarsTable.createdAt,
};

/** Id of the logged-in user; redirects to /login if there is no valid session. */
export const requireUserId = cache(async (): Promise<Uuid> => {
  const token = (await cookies()).get(AUTH_COOKIE)?.value;
  let userId: Uuid | undefined;

  if (token) {
    // Checking the token's expiry reads the current time, which must happen
    // at request time (Cache Components).
    await io();
    try {
      userId = verifyAuthToken(token).sub;
    } catch {
      // Invalid or expired token: treated as logged out.
    }
  }

  // redirect() works by throwing, so it must stay outside the try block.
  if (!userId) redirect("/login");
  return userId;
});

/** All calendars of the logged-in user. */
export async function getCalendars(): Promise<CalendarDto[]> {
  const userId = await requireUserId();

  return db
    .select(calendarColumns)
    .from(calendarsTable)
    .where(eq(calendarsTable.userId, userId))
    .orderBy(asc(calendarsTable.createdAt));
}

/**
 * One calendar of the logged-in user. Returns null if it doesn't exist or
 * belongs to another user. `id` may be any untrusted value.
 */
export async function getCalendar(id: unknown): Promise<CalendarDto | null> {
  const userId = await requireUserId();

  // Postgres throws when a uuid column is compared with a malformed uuid.
  if (typeof id !== "string" || !UUID_PATTERN.test(id)) return null;

  const [calendar] = await db
    .select(calendarColumns)
    .from(calendarsTable)
    .where(and(eq(calendarsTable.id, id), eq(calendarsTable.userId, userId)));

  return calendar ?? null;
}

/**
 * One calendar with its activities, ordered by start time. Returns null if it
 * doesn't exist or belongs to another user. `id` is the raw query parameter.
 */
export async function getCalendarWithActivities(
  id: string | string[] | undefined,
): Promise<{ calendar: CalendarDto; activities: ActivityDto[] } | null> {
  const calendar = await getCalendar(id);
  if (!calendar) return null;

  const activities = await db
    .select({
      id: activitiesTable.id,
      name: activitiesTable.name,
      createdAt: activitiesTable.createdAt,
      startingAt: activitiesTable.startingAt,
      endingAt: activitiesTable.endingAt,
    })
    .from(activitiesTable)
    .where(eq(activitiesTable.calendarId, calendar.id))
    .orderBy(asc(activitiesTable.startingAt));

  return {
    calendar,
    activities: activities.map((activity) => ({ ...activity, fromCalendar: calendar })),
  };
}
