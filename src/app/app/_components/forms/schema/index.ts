
import { experienceLevels } from "@/database/drizzle/schema"
import z from "zod"

export const jobInfoSchema = z.object({
  name: z.string().min(1, "Required"),
  title: z.string().min(1,"Required"),
  experienceLevel: z.enum(experienceLevels),
  description: z.string().min(1, "Required"),
})