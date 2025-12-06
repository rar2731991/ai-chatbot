"use server";

import { completeOnboarding } from "@/lib/db/queries";
import { auth } from "@/app/(auth)/auth";

export async function completeOnboardingAction() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    await completeOnboarding({ userId: session.user.id });
    return { success: true };
  } catch (error) {
    console.error("Failed to complete onboarding:", error);
    return { success: false, error: "Failed to complete onboarding" };
  }
}

export async function skipOnboardingAction() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    await completeOnboarding({ userId: session.user.id });
    return { success: true };
  } catch (error) {
    console.error("Failed to skip onboarding:", error);
    return { success: false, error: "Failed to skip onboarding" };
  }
}
