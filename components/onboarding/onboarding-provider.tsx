"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useSession } from "next-auth/react";
import { OnboardingModal } from "./onboarding-modal";
import { completeOnboarding } from "@/app/(auth)/actions";

interface OnboardingContextValue {
  showOnboarding: boolean;
  completeOnboarding: () => Promise<void>;
  skipOnboarding: () => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}

interface OnboardingProviderProps {
  children: ReactNode;
}

export function OnboardingProvider({ children }: OnboardingProviderProps) {
  const { data: session, update } = useSession();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Check if user needs onboarding
    if (session?.user) {
      const shouldShowOnboarding =
        session.user.type === "regular" &&
        !session.user.onboardingCompleted;

      setShowOnboarding(shouldShowOnboarding);
      setIsChecking(false);
    } else {
      setIsChecking(false);
    }
  }, [session]);

  const handleCompleteOnboarding = async () => {
    try {
      const result = await completeOnboarding();

      if (result.status === "success") {
        setShowOnboarding(false);
        // Update the session to reflect the new onboarding status
        await update();
      }
    } catch (error) {
      console.error("Failed to complete onboarding:", error);
    }
  };

  const handleSkipOnboarding = async () => {
    // Still mark as completed in the database
    await handleCompleteOnboarding();
  };

  const contextValue: OnboardingContextValue = {
    showOnboarding,
    completeOnboarding: handleCompleteOnboarding,
    skipOnboarding: handleSkipOnboarding,
  };

  // Don't render anything until we've checked the session
  if (isChecking) {
    return <>{children}</>;
  }

  return (
    <OnboardingContext.Provider value={contextValue}>
      {children}
      {showOnboarding && (
        <OnboardingModal
          onComplete={handleCompleteOnboarding}
          onSkip={handleSkipOnboarding}
        />
      )}
    </OnboardingContext.Provider>
  );
}
