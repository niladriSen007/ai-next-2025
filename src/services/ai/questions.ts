import { JobInfoSchema, QuestionDifficulty, QuestionSchema } from "@/database/drizzle/schema"
import { streamText } from "ai"
import { google } from "./models/google"

export function generateAiQuestions({
  jobInfo,
  previousQuestions,
  difficulty,
  onFinish,
}: {
  jobInfo: Pick<typeof JobInfoSchema.$inferInsert, "title" | "name" | "description" | "experienceLevel">
  previousQuestions: Pick<typeof QuestionSchema.$inferInsert, "text" | "difficulty">[]
  difficulty: QuestionDifficulty
  onFinish: (question: string) => void
}) {
  const previousMessages = previousQuestions?.flatMap(question => [
    {
      role: "user" as const, content: question?.difficulty,
    },
    {
      role: "assistant" as const, content: question.text
    },
  ])

  return streamText({
    model: google("gemini-2.5-flash"),
      onFinish: ({ text }) => onFinish(text),
    messages: [
      ...previousMessages,
      {
        role: "user",
        content: difficulty,
      },
    ],
    /*  maxSteps: 10, */
    /* experimental_continueSteps: true, */
    system: `You are an AI assistant that creates technical interview questions tailored to a specific job role. Your task is to generate one **realistic and relevant** technical question that matches the skill requirements of the job and aligns with the difficulty level provided by the user.

Job Information:
- Job Description: \`${jobInfo.description}\`
- Experience Level: \`${jobInfo.experienceLevel}\`
${jobInfo.title ? `\n- Job Title: \`${jobInfo.title}\`` : ""}

Guidelines:
- The question must reflect the skills and technologies mentioned in the job description.
- Make sure the question is appropriately scoped for the specified experience level.
- A difficulty level of "easy", "medium", or "hard" is provided by the user and should be used to tailor the question.
- Prefer practical, real-world challenges over trivia.
- Return only the question, clearly formatted (e.g., with code snippets or bullet points if needed). Do not include the answer.
- Return only one question at a time.
- It is ok to ask a question about just a single part of the job description, such as a specific technology or skill (e.g., if the job description is for a Next.js, Drizzle, and TypeScript developer, you can ask a TypeScript only question).
- The question should be formatted strictly in markdown format so it can be shown in the frontend using markdown libraries.
- Stop generating output as soon you have provided the full question.`,
  })
}