"use server"

import { db } from "@/database/drizzle/db";
import { UserSchema } from "@/database/drizzle/schema/user";
import { eq } from "drizzle-orm";
import { cacheTag } from "next/dist/server/use-cache/cache-tag";
import { getUserIdTag } from "../dbCache";


export async function getUser(id: string) {

  "use cache"
  cacheTag(getUserIdTag(id))

  return db?.query?.UserSchema?.findFirst({
    where: eq(UserSchema.id, id)
  });
}