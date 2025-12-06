"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { completeOnboardingAction, skipOnboardingAction } from "./actions";
import { toast } from "@/components/toast";

export default function OnboardingPage() {
  const router = useRouter();
  const { update: updateSession } = useSession();

  const handleComplete = async () => {
    const result = await completeOnboardingAction();
    
    if (result.success) {
      // Update the session to reflect onboarding completion
      await updateSession();
      
      toast({
        type: "success",
        description: "Welcome! Let's start chatting.",
      });
      router.push("/");
      router.refresh();
    } else {
      toast({
        type: "error",
        description: result.error || "Failed to complete onboarding",
      });
    }
  };

  const handleSkip = async () => {
    const result = await skipOnboardingAction();
    
    if (result.success) {
      // Update the session to reflect onboarding completion
      await updateSession();
      
      router.push("/");
      router.refresh();
    } else {
      toast({
        type: "error",
        description: result.error || "Failed to skip onboarding",
      });
    }
  };

  return <OnboardingWizard onComplete={handleComplete} onSkip={handleSkip} />;
}
