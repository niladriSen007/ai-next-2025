
import { getUser } from "@/features/users/actions"
import { auth } from "@clerk/nextjs/server"

export async function getCurrentUser({ allData = false }) {
  const { userId, redirectToSignIn } = await auth()

  return {
    userId,
    redirectToSignIn,
    user: allData && userId !== null ? await getUser(userId) : undefined
  }
}


/* export async function getUserById(id: string) {

  "use cache"
  cacheTag(getUserIdTag(id))

  return db?.query?.UserSchema?.findFirst({
    where: eq(UserSchema.id, id)
  })
} */