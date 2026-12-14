import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { db } from "./index";
import { activitiesTable, calendarsTable, usersTable } from "./schema";
import { mockActivities, mockCalendars } from "../mock/mockData";

// Owner of all mock calendars. Log in with this email and password.
const seedUser = {
    name: "Test Korisnik",
    email: "test@example.com",
    password: "lozinka123",
};

async function seed() {
    await db
        .insert(usersTable)
        .values({
            name: seedUser.name,
            email: seedUser.email,
            passHash: await bcrypt.hash(seedUser.password, 10),
        })
        .onConflictDoNothing({ target: usersTable.email });

    const [user] = await db
        .select({ id: usersTable.id })
        .from(usersTable)
        .where(eq(usersTable.email, seedUser.email));

    const calendars = await db
        .insert(calendarsTable)
        .values(
            mockCalendars.map((calendar) => ({
                id: calendar.id,
                name: calendar.name,
                createdAt: calendar.createdAt,
                userId: user.id,
            })),
        )
        .onConflictDoNothing()
        .returning({ id: calendarsTable.id });

    const activities = await db
        .insert(activitiesTable)
        .values(
            mockActivities.map((activity) => ({
                id: activity.id,
                name: activity.name,
                createdAt: activity.createdAt,
                startingAt: activity.startingAt,
                endingAt: activity.endingAt,
                calendarId: activity.fromCalendar.id,
            })),
        )
        .onConflictDoNothing()
        .returning({ id: activitiesTable.id });

    console.log(
        `Seeded: user ${seedUser.email}, ${calendars.length} new calendars, ${activities.length} new activities.`,
    );
}

seed()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(() => db.$client.end());
