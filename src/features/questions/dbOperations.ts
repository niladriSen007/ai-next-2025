import { db } from "@/database/drizzle/db";
import { QuestionSchema } from "@/database/drizzle/schema";
import { revalidateQuestionCache } from "./dbCache";

export async function inserQuestionToDb(
  question: typeof QuestionSchema.$inferInsert
) {
  const [newQuestion] = await db?.insert(QuestionSchema).values(question).returning({ id: QuestionSchema.id, jobInfoId: QuestionSchema.jobInfoId })
  revalidateQuestionCache(newQuestion)
  return newQuestion
}