import { integer, pgTable, varchar, uuid, timestamp, text } from "drizzle-orm/pg-core";
export const usersTable = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passHash: varchar("pass_hash", { length: 255 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),

});

export const calendarsTable = pgTable("calendars", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).notNull(),
    color: text("color"), // hex value, e.g. "#ef4444"
    createdAt: timestamp("created_at").defaultNow().notNull(),
    userId: uuid("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
});

export const activitiesTable = pgTable("activities", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    startingAt: timestamp("starting_at").notNull(),
    endingAt: timestamp("ending_at").notNull(),
    calendarId: uuid("calendar_id")
        .notNull()
        .references(() => calendarsTable.id, { onDelete: "cascade" }),
});
