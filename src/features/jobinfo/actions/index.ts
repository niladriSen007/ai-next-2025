"use server"

import { jobInfoSchema } from "@/app/app/_components/forms/schema";
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser";
import z from "zod";
import { insertJobIntoDb, updateJobInfoDb } from "../db_operations";
import { redirect } from "next/navigation";
import { db } from "@/database/drizzle/db";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { getJobInfoIdTag } from "../dbCache";
import { JobInfoSchema } from "@/database/drizzle/schema/jobinfo";
import { and, eq } from "drizzle-orm";


export async function createJobInfo(unsafeData: z.infer<typeof jobInfoSchema>) {

  const { userId } = await getCurrentUser({ allData: false })
  if (userId == null) {
    return {
      error: true,
      message: "You don't have permission to do this",
    }
  }

  // Validate the incoming data
  const { success, data } = jobInfoSchema.safeParse(unsafeData)

  if (!success) {
    throw new Error("Invalid data")
  }


  const jobInfo = await insertJobIntoDb({ ...data, userId })

  redirect(`/app/job-infos/${jobInfo.id}`)
}



export async function updateJobInfo(id: string, unsafeData: z.infer<typeof jobInfoSchema>) {

  const { userId } = await getCurrentUser({ allData: false })
  if (userId == null) {
    return {
      error: true,
      message: "You don't have permission to do this",
    }
  }

  const { success, data } = jobInfoSchema.safeParse(unsafeData)
  if (!success) {
    return {
      error: true,
      message: "Invalid job data",
    }
  }
  const existingJobInfo = await getJobInfo(id, userId)

   if (existingJobInfo == null) {
    return {
      error: true,
      message: "You don't have permission to do this",
    }
  }

    const jobInfo = await updateJobInfoDb(id, data)

  redirect(`/app/job-infos/${jobInfo.id}`)
}


export async function getJobInfo(id: string, userId: string) {
  "use cache"
  cacheTag(getJobInfoIdTag(id))

  return db.query.JobInfoSchema.findFirst({
    where: and(eq(JobInfoSchema.id, id), eq(JobInfoSchema.userId, userId)),
  })
}