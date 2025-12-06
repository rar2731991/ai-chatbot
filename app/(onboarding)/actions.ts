"use server";

import { auth } from "@/app/(auth)/auth";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function completeOnboarding() {
  try {
    const session = await auth();

    if (!session || !session.user || !session.user.id) {
      return { success: false, error: "Not authenticated" };
    }

    // Update the user's onboarding status
    await db
      .update(user)
      .set({ hasCompletedOnboarding: true })
      .where(eq(user.id, session.user.id));

    return { success: true };
  } catch (error) {
    console.error("Error completing onboarding:", error);
    return { success: false, error: "Failed to complete onboarding" };
  }
}
