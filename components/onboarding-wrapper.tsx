"use client";

import { useEffect, useState } from "react";
import { OnboardingDialog } from "./onboarding-dialog";
import {
  getOnboardingStatus,
  completeOnboarding,
} from "@/app/(chat)/actions/onboarding";

export function OnboardingWrapper() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkOnboarding() {
      try {
        const { hasCompletedOnboarding } = await getOnboardingStatus();
        setShowOnboarding(!hasCompletedOnboarding);
      } catch (error) {
        console.error("Error checking onboarding status:", error);
      } finally {
        setIsLoading(false);
      }
    }

    checkOnboarding();
  }, []);

  const handleComplete = async () => {
    try {
      await completeOnboarding();
      setShowOnboarding(false);
    } catch (error) {
      console.error("Error completing onboarding:", error);
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <OnboardingDialog open={showOnboarding} onComplete={handleComplete} />
  );
}
