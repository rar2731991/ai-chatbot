"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { OnboardingDialog } from "./onboarding-dialog";
import { completeOnboarding } from "@/app/(chat)/actions";
import { toast } from "./toast";

interface OnboardingWrapperProps {
  userId: string;
}

export function OnboardingWrapper({ userId }: OnboardingWrapperProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Small delay to ensure the page is fully loaded before showing onboarding
    const timer = setTimeout(() => {
      setOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleComplete = async () => {
    try {
      await completeOnboarding({ userId });
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast({
        type: "error",
        description: "Failed to complete onboarding. Please try again.",
      });
    }
  };

  return <OnboardingDialog onComplete={handleComplete} open={open} />;
}
