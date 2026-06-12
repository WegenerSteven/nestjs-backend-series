import { sql } from 'drizzle-orm';
import {
  pgTable,
  timestamp,
  varchar,
  uuid,
  boolean,
  text,
} from 'drizzle-orm/pg-core';

export const employees = pgTable('employees', {
  id: uuid('id').primaryKey().defaultRandom(),
  fName: varchar('firstName', { length: 100 }).notNull(),
  lName: varchar('lastName', { length: 100 }).notNull(),
  email: varchar('email', { length: 25 }).notNull().unique(),
  position: varchar('position', { length: 100 }).notNull(),
  department: varchar('department', { length: 100 }),
  notes: text('notes'),
  isActive: boolean('isActive').notNull().default(true),
  createdAt: timestamp('createdAt', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
  updatedAt: timestamp('updatedAt', { withTimezone: true })
    .notNull()
    .default(sql`now()`),
});

export type EmployeeRow = typeof employees.$inferSelect;
export type NewEmployeeRow = typeof employees.$inferInsert;
