"use server";

import { refresh } from "next/cache";
import { db } from "@/db";
import { calendarsTable } from "@/db/schema";
import { CALENDAR_COLORS } from "@/lib/calendarColors";
import { requireUserId } from "@/lib/data";

const MAX_NAME_LENGTH = 100;

/** Creates a calendar for the logged-in user. Returns an error message, or null on success. */
export async function createCalendar(
  name: string,
  color: string | null,
): Promise<string | null> {
  const userId = await requireUserId();

  // Server actions are public endpoints, so the arguments can't be trusted.
  const trimmedName = typeof name === "string" ? name.trim() : "";
  if (!trimmedName) return "Name is required.";
  if (trimmedName.length > MAX_NAME_LENGTH) {
    return `Name can have at most ${MAX_NAME_LENGTH} characters.`;
  }
  if (color !== null && !CALENDAR_COLORS.some((c) => c.hex === color)) {
    return "Unknown color.";
  }

  try {
    await db.insert(calendarsTable).values({ name: trimmedName, color, userId });
  } catch (error) {
    console.error("Creating calendar failed:", error);
    return "Calendar could not be created. Please try again.";
  }

  refresh();
  return null;
}
