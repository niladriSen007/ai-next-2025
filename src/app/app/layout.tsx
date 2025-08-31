import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { redirect } from "next/navigation"
import { ReactNode } from "react"
import Navbar from "./_components/navbar"


export default async function AppLayout({ children }: { children: ReactNode }) {
  const { userId, user } = await getCurrentUser({ allData: true })

  if (userId == null) return redirect("/")
  if (!user) return redirect("/onboarding")

  return (
    <div className="h-screen w-screen ">
      <Navbar user={user} />
      {children}
    </div>
  )
}