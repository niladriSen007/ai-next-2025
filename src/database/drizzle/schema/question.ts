import { relations } from "drizzle-orm"
import { pgEnum, pgTable, uuid, varchar } from "drizzle-orm/pg-core"
import { createdAt, id, updatedAt } from "../schemaHelpers"
import { JobInfoSchema } from "./jobinfo"


export const questionDifficulties = ["easy", "medium", "hard"] as const
export type QuestionDifficulty = (typeof questionDifficulties)[number]
export const questionDifficultyEnum = pgEnum(
  "questions_question_difficulty",
  questionDifficulties
)

export const QuestionSchema = pgTable("questions", {
  id,
  jobInfoId: uuid()
    .references(() => JobInfoSchema.id, { onDelete: "cascade" })
    .notNull(),
  text: varchar().notNull(),
  difficulty: questionDifficultyEnum().notNull(),
  createdAt,
  updatedAt,
})

export const QuestionsRelations = relations(QuestionSchema, ({ one }) => ({
  jobInfo: one(JobInfoSchema, {
    fields: [QuestionSchema.jobInfoId],
    references: [JobInfoSchema.id],
  }),
}))