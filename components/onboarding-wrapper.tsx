"use client";

import { useState, useTransition } from "react";
import { completeOnboarding } from "@/app/(chat)/actions";
import { OnboardingDialog } from "./onboarding-dialog";
import { toast } from "./toast";

type OnboardingWrapperProps = {
  showOnboarding: boolean;
  userId: string;
  children: React.ReactNode;
};

export function OnboardingWrapper({
  showOnboarding,
  userId,
  children,
}: OnboardingWrapperProps) {
  const [isOpen, setIsOpen] = useState(showOnboarding);
  const [_isPending, startTransition] = useTransition();

  const handleComplete = () => {
    startTransition(async () => {
      try {
        await completeOnboarding({ userId });
        setIsOpen(false);
      } catch (_error) {
        toast({
          type: "error",
          description: "Failed to complete onboarding. Please try again.",
        });
      }
    });
  };

  return (
    <>
      {children}
      <OnboardingDialog onComplete={handleComplete} open={isOpen} />
    </>
  );
}
