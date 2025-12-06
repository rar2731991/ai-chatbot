"use client";

import { useState } from "react";
import { completeOnboarding } from "@/app/(chat)/actions";
import { OnboardingDialog } from "./onboarding-dialog";
import { toast } from "./toast";

type OnboardingWrapperProps = {
  userId: string;
};

export function OnboardingWrapper({ userId }: OnboardingWrapperProps) {
  const [open, setOpen] = useState(true);

  const handleComplete = async () => {
    try {
      await completeOnboarding({ userId });
      setOpen(false);
    } catch (_error) {
      toast({
        type: "error",
        description: "Failed to complete onboarding. Please try again.",
      });
    }
  };

  return <OnboardingDialog onComplete={handleComplete} open={open} />;
}
