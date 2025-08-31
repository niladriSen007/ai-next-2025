"use client"
import { BackLink } from "@/components/shared/back-link"
import { MarkdownRenderer } from "@/components/shared/markdown-renderer"
import { Button } from "@/components/ui/button"
import { LoadingSwap } from "@/components/ui/loading-swap"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { JobInfoSchema, questionDifficulties, QuestionDifficulty } from "@/database/drizzle/schema"
import { formatQuestionDifficulty } from "@/features/questions/lib/questionFormatter"
import { useCompletion } from "@ai-sdk/react"
import { useMemo, useState } from "react"
import { errorToast } from "../../interviews/new/_components/error_toast"
import z from "zod"


type Status = "awaiting-answer" | "awaiting-difficulty" | "init"

const NewQuestionsPage = ({ jobInfo }: {
  jobInfo: Pick<typeof JobInfoSchema.$inferInsert, "id" | "name" | "title">
}) => {


  const [status, setStatus] = useState<Status>("init")
  const [answer, setAnswer] = useState<string | null>(null)


  const {
    complete: generateQuestion,
    completion: question,
    setCompletion: setQuestion,
    isLoading: isGeneratingQuestion,
   /*  data, */
  } = useCompletion({
    api: "/api/ai/questions/generate-questions",
    onFinish: () => {
      setStatus("awaiting-answer")
    },
    onError: error => {
      errorToast(error.message)
    },
  })



  const {
    complete: generateFeedback,
    completion: feedback,
    setCompletion: setFeedback,
    isLoading: isGeneratingFeedback,
  } = useCompletion({
    api: "/api/ai/questions/generate-feedback",
    onFinish: () => {
      setStatus("awaiting-difficulty")
    },
    onError: error => {
      errorToast(error.message)
    },
  })

/*   const questionId = useMemo(() => {
    const item = data?.at(-1)
    if (item == null) return null
    const parsed = z.object({ questionId: z.string() }).safeParse(item)
    if (!parsed.success) return null

    return parsed.data.questionId
  }, [data]) */


  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-[2000px] mx-auto flex-grow  min-h-[200vh] overflow-x-hidden">
      <div className="container flex gap-4 mt-4 items-center justify-between">
        <div className="flex-grow basis-0 ">
          <BackLink href={`/app/job-infos/${jobInfo.id}`}>
            {jobInfo.name}
          </BackLink>
        </div>
        <Controls
          reset={() => {
            setStatus("init")
            setQuestion("")
            setFeedback("")
            setAnswer(null)
          }}
          disableAnswerButton={
            answer == null || answer.trim() === "" 
          }
          isLoading={isGeneratingFeedback || isGeneratingQuestion}
          generateFeedback={() => {
            if (answer == null || answer.trim() === "" )
              return

            /* generateFeedback(answer?.trim(), { body: { questionId } }) */
          }}
          generateQuestion={difficulty => {
            setQuestion("")
            setFeedback("")
            setAnswer(null)
            generateQuestion(difficulty, { body: { jobInfoId: jobInfo.id } })
          }}
          status={status} />
        <div className="flex-grow hidden md:block" />
      </div>
      <QuestionsContainer {...{ question, feedback, answer, status, setAnswer }} />
    </div>
  )
}
export default NewQuestionsPage



function QuestionsContainer({
  question,
  feedback,
  answer,
  status,
  setAnswer,
}: {
  question: string | null
  feedback: string | null
  answer: string | null
  status: Status
  setAnswer: (value: string) => void
}) {

  console.log(typeof question)
  
  return (
    <ResizablePanelGroup direction="horizontal" className="flex-grow border-t h-full ">
      <ResizablePanel id="question-and-feedback" defaultSize={50} minSize={10}>
        <ResizablePanelGroup direction="vertical" className="flex-grow ">
          <ResizablePanel id="question" defaultSize={25} minSize={10}>
            <ScrollArea className=" min-w-48 ">
              {status === "init" && (question == null || question.trim() === "")  ? (
                <p className="text-base md:text-lg flex items-center justify-center h-full p-6">
                  Get started by selecting a question difficulty above.
                </p>
              ) : (
                question && (
                  <MarkdownRenderer className="p-6">
                    {question}
                  </MarkdownRenderer>
                )
              )}
            </ScrollArea>
          </ResizablePanel>
          {feedback && (
            <>
              <ResizableHandle withHandle />
              <ResizablePanel id="feedback" defaultSize={75} minSize={5}>
                <ScrollArea className="h-full min-w-48 *:h-full">
                  <MarkdownRenderer className="p-6">
                    {feedback}
                  </MarkdownRenderer>
                </ScrollArea>
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </ResizablePanel>
      <ResizableHandle withHandle className="bg-gray-300 " />
      <ResizablePanel id="answer" defaultSize={50} minSize={10}>
        <ScrollArea className="h-full min-w-48 *:h-full">
          <Textarea
            disabled={status !== "awaiting-answer"}
            onChange={e => setAnswer(e.target.value)}
            value={answer ?? ""}
            placeholder="Type your answer here..."
            className="w-full h-full resize-none border-none rounded-none focus-visible:ring focus-visible:ring-inset focus-visible:!bg-gray-700/40 !text-base p-6"
          />
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}


function Controls({
  status,
  isLoading,
  disableAnswerButton,
  generateQuestion,
  generateFeedback,
  reset,
}: {
  disableAnswerButton: boolean
  status: Status
  isLoading: boolean
  generateQuestion: (difficulty: QuestionDifficulty) => void
  generateFeedback: () => void
  reset: () => void
}) {
  return (
    <div className="flex gap-2">
      {status === "awaiting-answer" ? (
        <>
          <Button
            onClick={reset}
            disabled={isLoading}
            variant="outline"
            size="sm"
          >
            <LoadingSwap isLoading={isLoading}>Skip</LoadingSwap>
          </Button>
          <Button
            onClick={generateFeedback}
            disabled={disableAnswerButton}
            size="sm"
          >
            <LoadingSwap isLoading={isLoading}>Answer</LoadingSwap>
          </Button>
        </>
      ) : (
        questionDifficulties.map(difficulty => (
          <Button
            key={difficulty}
            size="sm"
            disabled={isLoading}
            onClick={() => generateQuestion(difficulty)}
          >
            <LoadingSwap isLoading={isLoading}>
              {formatQuestionDifficulty(difficulty)}
            </LoadingSwap>
          </Button>
        ))
      )}
    </div>
  )
}