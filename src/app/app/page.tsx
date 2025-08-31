import { Loader2Icon } from "lucide-react"
import { Suspense } from "react"
import { JobInfo } from "./_components/job-info"
import { Skeleton } from "@/components/ui/skeleton"
import JdListSkeleton from "./_components/skeletons/jd-list-skeleton"

const AppHomePage = () => {
  return (
    <Suspense
      fallback={<JdListSkeleton />}
    >
      <JobInfo />
    </Suspense>
  )
}



export default AppHomePage