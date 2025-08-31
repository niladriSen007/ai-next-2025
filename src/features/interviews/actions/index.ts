"use server"

import { getJobInfo } from "@/features/jobinfo/actions"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { insertToInterviewDb } from "../db_operations"

export async function createInterview({ jobInfoId }: { jobInfoId: string }) {

  const { userId } = await getCurrentUser({ allData: false })
  if (userId == null) {
    return {
      error: true,
      message: "You don't have permission to do this",
    }
  }

  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) {
    return {
      error: true,
      message: "Job info not found",
    }
  }

  const interview = await insertToInterviewDb({
    jobInfoId,
    duration: "00:00:00"
  })

  return {
    error: false,
    id: interview.id,
  }

}