import { NextRequest } from "next/server";
import { verifyWebhook } from "@clerk/nextjs/webhooks"
import { deleteUser, upsertUser } from "@/features/users/db_operations";

export async function POST(req: NextRequest) {
  try {
    const event = await verifyWebhook(req)

    switch (event.type) {
      case "user.created":
      case "user.updated":
        const clerkData = event.data;
        const email = clerkData?.email_addresses?.find(e => e?.id === clerkData?.primary_email_address_id)?.email_address;
        if (!email) {
          return new Response("Missing email address", { status: 400 })
        }
        // Upsert user in your database
        await upsertUser({
          id: clerkData.id,
          email: email,
          name: `${clerkData?.first_name} ${clerkData?.last_name}`,
          imageUrl: clerkData?.image_url,
          createdAt: new Date(clerkData?.created_at),
          updatedAt: new Date(clerkData?.updated_at)
        })
        break
      case "user.deleted":
        if (!event?.data?.id) {
          return new Response("Missing user ID", { status: 400 })
        }
        await deleteUser(event?.data?.id)
        break
      default:
        return new Response("Unhandled event type", { status: 400 })
    }
  } catch {
    return new Response("Invalid webhook", { status: 400 })
  }
  return new Response("Webhook received", { status: 200 })
}