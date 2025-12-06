"use server";

import { updateUserOnboardingStatus } from "@/lib/db/queries";

export async function completeOnboarding(userId: string) {
  try {
    await updateUserOnboardingStatus({ userId, completed: true });
    return { success: true };
  } catch (error) {
    console.error("Failed to complete onboarding:", error);
    throw new Error("Failed to complete onboarding");
  }
}
