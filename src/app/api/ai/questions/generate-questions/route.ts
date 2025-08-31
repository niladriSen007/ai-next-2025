import { db } from "@/database/drizzle/db";
import { questionDifficulties, QuestionSchema } from "@/database/drizzle/schema";
import { getJobInfo } from "@/features/jobinfo/actions";
import { getQuestionJobInfoTag } from "@/features/questions/dbCache";
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser";
import { asc, eq } from "drizzle-orm";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { createUIMessageStream, createUIMessageStreamResponse, streamText } from "ai"
import { generateAiQuestions } from "@/services/ai/questions";
import { inserQuestionToDb } from "@/features/questions/dbOperations";

const schema = z.object({
  prompt: z.enum(questionDifficulties),
  jobInfoId: z.string().min(1),
})

export async function POST(req: NextRequest) {
  const body = await req?.json()
  const { success, data } = schema.safeParse(body)


  
  if (!success) {
    return new NextResponse("Error generating your question", { status: 400 })
  }
  
  const { prompt: difficulty, jobInfoId } = data
  const { userId } = await getCurrentUser({ allData: false })
  
  if (userId == null) {
    return new NextResponse("You are not logged in", { status: 401 })
  }
  
  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) {
    return new NextResponse("You do not have permission to do this", {
      status: 403,
    })
  }
  
  const previousQuestions = await getQuestions(jobInfoId)
  console.log(previousQuestions,"body")

  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      execute: async writer => {
        const response =  generateAiQuestions({
          jobInfo,
          previousQuestions,
          difficulty,
          onFinish: async (question) => {
            /* const { id } = await inserQuestionToDb({
              text: question,
              difficulty,
              jobInfoId
            })

            writer.writer?.write({ questionId: id }) */
          },
        })

        if(response?.toUIMessageStreamResponse?.()?.body == null) {
          return
        }
        writer?.writer?.merge(response?.toUIMessageStream())
        
 /*        console.log(response?.toUIMessageStreamResponse()?.body,"res") */
       /*  await streamText(response, writer) */
      }
    })
  })

}


async function getQuestions(jobInfoId: string) {
  "use cache"
  cacheTag(getQuestionJobInfoTag(jobInfoId))

  return db.query.QuestionSchema.findMany({
    where: eq(QuestionSchema.jobInfoId, jobInfoId),
    orderBy: asc(QuestionSchema.createdAt),
  })
}