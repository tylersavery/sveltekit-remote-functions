import { pgTable, serial, varchar, boolean } from 'drizzle-orm/pg-core';

export const task = pgTable('task', {
	id: serial('id').primaryKey(),
	name: varchar('name', { length: 100 }),
	isComplete: boolean("is_complete").default(false)
});
