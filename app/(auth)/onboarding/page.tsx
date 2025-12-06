import { redirect } from "next/navigation";
import { auth } from "@/app/(auth)/auth";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { getUserById } from "@/lib/db/queries";
import { guestRegex } from "@/lib/constants";

export default async function OnboardingPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  // Guest users should not see onboarding
  const isGuest = guestRegex.test(session.user.email ?? "");
  if (isGuest) {
    redirect("/");
  }

  // Check if user has already completed onboarding
  const user = await getUserById({ id: session.user.id });
  if (user?.onboardingCompleted) {
    redirect("/");
  }

  return (
    <OnboardingWizard
      userId={session.user.id}
      userEmail={session.user.email ?? ""}
    />
  );
}
