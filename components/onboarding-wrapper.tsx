"use client";

import { useState } from "react";
import { OnboardingDialog } from "./onboarding-dialog";
import { completeOnboarding } from "@/app/(chat)/actions";
import { toast } from "./toast";

interface OnboardingWrapperProps {
  userId: string;
}

export function OnboardingWrapper({ userId }: OnboardingWrapperProps) {
  const [open, setOpen] = useState(true);

  const handleComplete = async () => {
    try {
      await completeOnboarding({ userId });
      setOpen(false);
    } catch (error) {
      toast({
        type: "error",
        description: "Failed to complete onboarding. Please try again.",
      });
    }
  };

  return <OnboardingDialog open={open} onComplete={handleComplete} />;
}
