"use server";

import { auth } from "@/app/(auth)/auth";
import { markOnboardingComplete, resetOnboarding } from "@/lib/db/queries";

export async function completeOnboarding() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await markOnboardingComplete({ userId: session.user.id });
    return { success: true };
  } catch (error) {
    console.error("Error completing onboarding:", error);
    return { success: false, error: "Failed to complete onboarding" };
  }
}

export async function restartOnboarding() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await resetOnboarding({ userId: session.user.id });
    return { success: true };
  } catch (error) {
    console.error("Error restarting onboarding:", error);
    return { success: false, error: "Failed to restart onboarding" };
  }
}
