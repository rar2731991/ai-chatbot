"use server";

import { redirect } from "next/navigation";
import { auth } from "@/app/(auth)/auth";
import { completeOnboardingByUserId } from "@/lib/db/queries";

export type CompleteOnboardingState = {
  status: "idle" | "success" | "error";
};

export async function completeOnboardingAction(
  _prevState: CompleteOnboardingState
): Promise<CompleteOnboardingState> {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.type === "guest") {
    return { status: "error" };
  }

  try {
    await completeOnboardingByUserId({ userId: session.user.id });

    return { status: "success" };
  } catch (_error) {
    return { status: "error" };
  }
}
