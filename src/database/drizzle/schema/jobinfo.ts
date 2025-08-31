import { pgEnum, pgTable, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, updatedAt } from "../schemaHelpers";
import { UserSchema } from "./user";
import { relations } from "drizzle-orm";
import { QuestionSchema } from "./question";
import { InterviewSchema } from "./interview";

export const experienceLevels = ["junior", "mid-level", "senior"] as const
export type ExperienceLevel = (typeof experienceLevels)[number]
export const experienceLevelEnum = pgEnum(
  "job_infos_experience_level",
  experienceLevels
)

export const JobInfoSchema = pgTable("job_info", {
  id,
  title: varchar().notNull(),
  name: varchar().notNull(),
  experienceLevel: experienceLevelEnum().notNull(),
  description: varchar().notNull(),
  userId: varchar().references(() => UserSchema?.id, {
    onDelete: "cascade"
  }).notNull(),
  createdAt,
  updatedAt
})

export const JobInfoRelations = relations(JobInfoSchema, ({ one, many }) => ({
  user: one(UserSchema, {
    fields: [JobInfoSchema.userId],
    references: [UserSchema.id]
  }),
  questions: many(QuestionSchema),
  interviews: many(InterviewSchema)
}))
