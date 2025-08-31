import { getJobInfo } from "@/features/jobinfo/actions"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { Loader2Icon } from "lucide-react"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import NewQuestionsPage from "./_components/new-questions-page"

const page = async ({
  params,
}: {
  params: Promise<{ jobInfoId: string }>
}) => {
  const { jobInfoId } = await params

  return (
    <Suspense
      fallback={
        <div className="h-screen-header flex items-center justify-center">
          <Loader2Icon className="animate-spin size-24" />
        </div>
      }
    >
      <SuspendedComponent jobInfoId={jobInfoId} />
    </Suspense>
  )
}
export default page


async function SuspendedComponent({ jobInfoId }: { jobInfoId: string }) {
  const { userId, redirectToSignIn } = await getCurrentUser({ allData: false })
  if (userId == null) return redirectToSignIn()

 /*  if (!(await canCreateQuestion())) return redirect("/app/upgrade") */

  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) return notFound()

  return <NewQuestionsPage jobInfo={jobInfo} />
}


