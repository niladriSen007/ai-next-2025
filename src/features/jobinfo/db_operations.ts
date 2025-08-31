import { db } from "@/database/drizzle/db";
import { JobInfoSchema } from "@/database/drizzle/schema";
import { revalidateJobInfoCache } from "./dbCache";
import { eq } from "drizzle-orm";

export async function insertJobIntoDb(jobInfo: typeof JobInfoSchema.$inferInsert) {
  const [newJobInfo] = await db.insert(JobInfoSchema).values(jobInfo).returning({
    id: JobInfoSchema?.id,
    userId: JobInfoSchema?.userId
  })

  revalidateJobInfoCache(newJobInfo)

  return newJobInfo
}

export async function updateJobInfoDb(
  id: string,
  jobInfo: Partial<typeof JobInfoSchema.$inferInsert>
) {
  const [updatedJobInfo] = await db
    .update(JobInfoSchema)
    .set(jobInfo)
    .where(eq(JobInfoSchema.id, id))
    .returning({
      id: JobInfoSchema.id,
      userId: JobInfoSchema.userId,
    })

  revalidateJobInfoCache(updatedJobInfo)

  return updatedJobInfo
}