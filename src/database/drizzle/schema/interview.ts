import { pgTable, uuid, varchar } from "drizzle-orm/pg-core"
import { createdAt, id, updatedAt } from "../schemaHelpers"

import { relations } from "drizzle-orm/relations"
import { JobInfoSchema } from "./jobinfo"

export const InterviewSchema = pgTable("interviews", {
  id,
  jobInfoId: uuid()
    .references(() => JobInfoSchema.id, { onDelete: "cascade" })
    .notNull(),
  duration: varchar().notNull(),
  humeChatId: varchar(),
  feedback: varchar(),
  createdAt,
  updatedAt,
})

export const InterviewRelations = relations(InterviewSchema, ({ one }) => ({
  jobInfo: one(JobInfoSchema, {
    fields: [InterviewSchema.jobInfoId],
    references: [JobInfoSchema.id],
  }),
}))