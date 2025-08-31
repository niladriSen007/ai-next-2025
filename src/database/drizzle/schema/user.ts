import { relations } from "drizzle-orm/relations";
import { pgTable, varchar } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "../schemaHelpers";
import { JobInfoSchema } from "./jobinfo";

export const UserSchema = pgTable("users", {
  id: varchar().primaryKey(),
  name: varchar().notNull(),
  email: varchar().notNull().unique(),
  imageUrl: varchar().notNull(),
  createdAt,
  updatedAt
})

export const userRelations = relations(UserSchema, ({ many }) => ({
  jobInfos: many(JobInfoSchema)
}))