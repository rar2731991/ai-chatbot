"use server";

import { auth } from "@/app/(auth)/auth";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function updateOnboardingStep(step: string) {
  const session = await auth();

  if (!session || !session.user || !session.user.id) {
    return { error: "Unauthorized" };
  }

  await db
    .update(user)
    .set({
      onboardingStep: step,
    })
    .where(eq(user.id, session.user.id));

  return { success: true };
}

export async function completeOnboarding() {
  const session = await auth();

  if (!session || !session.user || !session.user.id) {
    return { error: "Unauthorized" };
  }

  await db
    .update(user)
    .set({
      onboardingCompleted: true,
      onboardingStep: null,
    })
    .where(eq(user.id, session.user.id));

  return { success: true };
}
