"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { completeOnboarding } from "@/app/(chat)/actions";
import { OnboardingDialog } from "./onboarding-dialog";
import { onboardingSteps } from "./onboarding-steps";

type OnboardingWrapperProps = {
  shouldShow: boolean;
};

export function OnboardingWrapper({ shouldShow }: OnboardingWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (shouldShow) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [shouldShow]);

  const handleComplete = async () => {
    setIsOpen(false);
    const result = await completeOnboarding();

    if (result.success) {
      toast.success("Welcome! You're all set to start chatting.");
    } else {
      console.error("Failed to complete onboarding:", result.error);
    }
  };

  const handleSkip = async () => {
    setIsOpen(false);
    await completeOnboarding();
  };

  if (!shouldShow) {
    return null;
  }

  return (
    <OnboardingDialog
      isOpen={isOpen}
      onComplete={handleComplete}
      onSkip={handleSkip}
      steps={onboardingSteps}
    />
  );
}
