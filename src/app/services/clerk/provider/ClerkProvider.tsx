import { ClerkProvider as ActualClerkProvider } from "@clerk/nextjs"

export const ClerkProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ActualClerkProvider>
      {children}
    </ActualClerkProvider>
  )
}
