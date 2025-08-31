import JobInfoForm from "@/app/app/_components/forms/job-info-form"
import { BackLink } from "@/components/shared/back-link"
import { Card, CardContent } from "@/components/ui/card"
import { db } from "@/database/drizzle/db"
import { JobInfoSchema } from "@/database/drizzle/schema"
import { getJobInfoIdTag } from "@/features/jobinfo/dbCache"
import { cn } from "@/lib/utils"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { and, eq } from "drizzle-orm"
import { Loader2 } from "lucide-react"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import { notFound } from "next/navigation"
import { Suspense } from "react"

const JobInfoEditpage = async ({ params }: {
  params: Promise<{ jobInfoId: string }>
}) => {

  const { jobInfoId } = await params
  const { userId } = await getCurrentUser({ allData: false })
  if (userId == null) return notFound()

  return (
    <div className="my-12 max-w-7xl mx-auto space-y-4">
      <JobInfoBackLink jobInfoId={jobInfoId} userId={userId} />

      <h1 className="text-3xl md:text-5xl font-bold mt-4">Edit Job Description</h1>

      <Card>
        <CardContent>
          <Suspense
            fallback={<Loader2 className="size-24 animate-spin mx-auto" />}
          >
            <SuspendedForm jobInfoId={jobInfoId} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
export default JobInfoEditpage


async function SuspendedForm({ jobInfoId }: { jobInfoId: string }) {
  const { userId, redirectToSignIn } = await getCurrentUser({ allData: false })
  if (userId == null) return redirectToSignIn()

  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) return notFound()

  return <JobInfoForm jobInfo={jobInfo} />
}


export function JobInfoBackLink({
  jobInfoId,
  userId,
  className,
}: {
  jobInfoId: string
  userId: string
  className?: string
}) {
  return (
    <BackLink
      href={`/app/job-infos/${jobInfoId}`}
      className={cn("mb-4", className)}
    >
      <Suspense fallback="Job Description">
        <JobName jobInfoId={jobInfoId} userId={userId} />
      </Suspense>
    </BackLink>
  )
}

async function JobName({ jobInfoId, userId }: { jobInfoId: string, userId: string }) {
  const jobInfo = await getJobInfo(jobInfoId, userId)
  return jobInfo?.name ?? "Job Description"
}


async function getJobInfo(id: string, userId: string) {
  "use cache"
  cacheTag(getJobInfoIdTag(id))


  return db.query.JobInfoSchema.findFirst({
    where: and(eq(JobInfoSchema.id, id), eq(JobInfoSchema.userId, userId)),
  })
}