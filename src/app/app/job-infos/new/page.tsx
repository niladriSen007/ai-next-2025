import { BackLink } from "@/components/shared/back-link"
import { Card, CardContent } from "@/components/ui/card"
import JobInfoForm from "../../_components/forms/job-info-form"

const page = () => {
  return (
    <div className="my-12 max-w-7xl mx-auto space-y-4">
      <BackLink href="/app">Dashboard</BackLink>

      <h1 className="text-3xl md:text-4xl">Create New Job Description</h1>

      <Card>
        <CardContent>
          <JobInfoForm />
        </CardContent>
      </Card>
    </div>
  )
}
export default page