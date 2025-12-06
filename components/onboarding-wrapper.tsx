"use client";

import { useState } from "react";
import { OnboardingDialog } from "./onboarding-dialog";
import { completeOnboarding } from "@/app/(chat)/actions";

interface OnboardingWrapperProps {
  showOnboarding: boolean;
  userId: string;
}

export function OnboardingWrapper({
  showOnboarding,
  userId,
}: OnboardingWrapperProps) {
  const [isOpen, setIsOpen] = useState(showOnboarding);

  const handleComplete = async () => {
    setIsOpen(false);
    await completeOnboarding({ userId });
  };

  return <OnboardingDialog open={isOpen} onComplete={handleComplete} />;
}
