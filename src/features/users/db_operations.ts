import { db } from "@/database/drizzle/db";
import { UserSchema } from "@/database/drizzle/schema";
import { eq } from "drizzle-orm";

export async function upsertUser(user: typeof UserSchema.$inferInsert) {
  await db.insert(UserSchema).values(user).onConflictDoUpdate({
    target: [UserSchema.id],
    set: user
  })
}

export async function deleteUser(id: string) {
  await db.delete(UserSchema).where(eq(UserSchema.id, id));
}