import { Skeleton } from "@/components/ui/skeleton"

const JdListSkeleton = () => {
  return (
    <div className="space-y-4 max-w-7xl mx-auto my-16">
      <div className="flex items-end justify-between mb-6">
        <Skeleton className="w-72 h-12" />
        <Skeleton className="w-32 h-8" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Skeleton className="w-[1/2] h-48" />
        <Skeleton className="w-[1/2] h-48" />
        <Skeleton className="w-[1/2] h-48" />
        <Skeleton className="w-[1/2] h-48" />
      </div>
    </div>
  )
}
export default JdListSkeleton