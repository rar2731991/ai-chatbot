"use server";

import { auth } from "@/app/(auth)/auth";
import { getUserById, updateUserOnboardingStatus } from "@/lib/db/queries";

export async function completeOnboarding() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    await updateUserOnboardingStatus(session.user.id, true);
    return { success: true };
  } catch (error) {
    console.error("Failed to complete onboarding:", error);
    return { success: false, error: "Failed to update onboarding status" };
  }
}

export async function getOnboardingStatus() {
  const session = await auth();

  if (!session?.user?.id) {
    return { hasCompletedOnboarding: true }; // Don't show onboarding if not authenticated
  }

  try {
    const user = await getUserById(session.user.id);
    return {
      hasCompletedOnboarding: user?.hasCompletedOnboarding ?? false,
    };
  } catch (error) {
    console.error("Failed to get onboarding status:", error);
    return { hasCompletedOnboarding: true }; // Default to completed on error
  }
}
