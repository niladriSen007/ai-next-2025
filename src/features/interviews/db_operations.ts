import { db } from "@/database/drizzle/db"
import { InterviewSchema } from "@/database/drizzle/schema"
import { revalidateInterviewCache } from "./dbCache"
import { eq } from "drizzle-orm"

export async function insertToInterviewDb(
  interview: typeof InterviewSchema.$inferInsert
) {
  const [newInterview] = await db
    .insert(InterviewSchema)
    .values(interview)
    .returning({ id: InterviewSchema.id, jobInfoId: InterviewSchema.jobInfoId })

  revalidateInterviewCache(newInterview)

  return newInterview
}


export async function updateInterview(
  id: string,
  interview: Partial<typeof InterviewSchema.$inferInsert>
) {
  const [newInterview] = await db
    .update(InterviewSchema)
    .set(interview)
    .where(eq(InterviewSchema.id, id))
    .returning({ id: InterviewSchema.id, jobInfoId: InterviewSchema.jobInfoId })

  revalidateInterviewCache(newInterview)

  return newInterview
}