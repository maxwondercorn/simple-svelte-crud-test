import { mysqlTable, serial, varchar, int } from "drizzle-orm/mysql-core";

// -------------------
// States Lookup Table
// -------------------
export const states = mysqlTable("states", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
});

// -------------------
// Users Table
// -------------------
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  state_id: int("state_id")
    .references(() => states.id) // Foreign key to states
    .notNull(),
});