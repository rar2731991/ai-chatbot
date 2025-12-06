"use client";

import { useEffect, useState } from "react";
import { completeOnboarding } from "@/app/(chat)/onboarding-actions";
import { OnboardingDialog } from "@/components/onboarding-dialog";
import { toast } from "@/components/toast";

type OnboardingWrapperProps = {
  shouldShowOnboarding: boolean;
};

export function OnboardingWrapper({
  shouldShowOnboarding,
}: OnboardingWrapperProps) {
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Small delay to ensure the page is loaded before showing onboarding
    if (shouldShowOnboarding) {
      const timer = setTimeout(() => {
        setShowOnboarding(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [shouldShowOnboarding]);

  const handleComplete = async () => {
    const result = await completeOnboarding();
    if (result.success) {
      setShowOnboarding(false);
      toast({
        type: "success",
        description: "Welcome aboard! You're all set to start chatting.",
      });
    } else {
      console.error("Failed to complete onboarding:", result.error);
      // Still close the dialog even if the update fails
      setShowOnboarding(false);
    }
  };

  const handleSkip = async () => {
    const result = await completeOnboarding();
    if (result.success) {
      setShowOnboarding(false);
    } else {
      console.error("Failed to skip onboarding:", result.error);
      // Still close the dialog even if the update fails
      setShowOnboarding(false);
    }
  };

  return (
    <OnboardingDialog
      onComplete={handleComplete}
      onSkip={handleSkip}
      open={showOnboarding}
    />
  );
}
