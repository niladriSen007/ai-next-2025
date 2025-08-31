import { getJobInfo } from "@/features/jobinfo/actions"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { Loader2Icon } from "lucide-react"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { fetchAccessToken } from "hume";
import { env } from "@/data/env/server"
import { VoiceProvider } from "@humeai/voice-react"
import { UserSchema } from "@/database/drizzle/schema"
import StartCall from "./_components/start-call"

const page = async ({
  params,
}: {
  params: Promise<{ jobInfoId: string }>
}) => {
  const { jobInfoId } = await params
  const { userId, redirectToSignIn, user } = await getCurrentUser({ allData: true })
  if (!userId || !user) return redirectToSignIn()
  return (
    <Suspense
      fallback={
        <div className="h-screen-header flex items-center justify-center">
          <Loader2Icon className="animate-spin size-24" />
        </div>
      }
    >
      <SuspendedComponent {...{ jobInfoId, userId, user }} />
    </Suspense>
  )
}
export default page


async function SuspendedComponent({ jobInfoId, userId, user }: { jobInfoId: string, userId: string, user: typeof UserSchema.$inferInsert }) {


  /* if (!(await canCreateInterview())) return redirect("/app/upgrade") */

  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) return notFound()

  const accessToken = await fetchAccessToken({
    apiKey: env.HUME_API_KEY,
    secretKey: env.HUME_SECRET_KEY,
  })

  return (
    <VoiceProvider>
      <StartCall jobInfo={jobInfo} user={user} accessToken={accessToken} />
    </VoiceProvider>
  )
}