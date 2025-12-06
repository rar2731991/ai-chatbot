"use server";

import { auth } from "@/app/(auth)/auth";
import {
  createUserMetadata,
  getUserMetadata,
  updateUserOnboardingStatus,
} from "@/lib/db/queries";

export async function getOnboardingStatus() {
  const session = await auth();

  if (!session || !session.user) {
    return { hasCompletedOnboarding: true };
  }

  try {
    let metadata = await getUserMetadata({ userId: session.user.id });

    // If no metadata exists, create it
    if (!metadata) {
      const [newMetadata] = await createUserMetadata({
        userId: session.user.id,
      });
      metadata = newMetadata;
    }

    return {
      hasCompletedOnboarding: metadata.hasCompletedOnboarding,
    };
  } catch (error) {
    console.error("Error getting onboarding status:", error);
    return { hasCompletedOnboarding: true };
  }
}

export async function completeOnboarding() {
  const session = await auth();

  if (!session || !session.user) {
    throw new Error("Unauthorized");
  }

  try {
    // Ensure metadata exists
    let metadata = await getUserMetadata({ userId: session.user.id });

    if (!metadata) {
      await createUserMetadata({ userId: session.user.id });
    }

    await updateUserOnboardingStatus({
      userId: session.user.id,
      hasCompletedOnboarding: true,
    });

    return { success: true };
  } catch (error) {
    console.error("Error completing onboarding:", error);
    throw new Error("Failed to complete onboarding");
  }
}
