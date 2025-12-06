"use client";

import { useRouter } from "next/navigation";
import { OnboardingSteps } from "@/components/onboarding/onboarding-steps";
import { WelcomeStep } from "@/components/onboarding/welcome-step";
import { FeaturesStep } from "@/components/onboarding/features-step";
import { PreferencesStep } from "@/components/onboarding/preferences-step";
import type { OnboardingStep } from "@/components/onboarding/onboarding-steps";
import { completeOnboarding } from "./actions";
import { toast } from "sonner";

export default function OnboardingPage() {
  const router = useRouter();

  const steps: OnboardingStep[] = [
    {
      id: "welcome",
      title: "Welcome",
      description: "Get started with AI Chat",
      content: <WelcomeStep />,
    },
    {
      id: "features",
      title: "Features",
      description: "Explore what you can do",
      content: <FeaturesStep />,
    },
    {
      id: "preferences",
      title: "Preferences",
      description: "Customize your experience",
      content: <PreferencesStep />,
    },
  ];

  const handleComplete = async () => {
    try {
      const result = await completeOnboarding();

      if (result.success) {
        toast.success("Welcome aboard! Let's get started.");
        router.push("/");
        router.refresh();
      } else {
        toast.error("Failed to complete onboarding. Please try again.");
      }
    } catch (error) {
      console.error("Error completing onboarding:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Let's get you set up
        </h1>
        <p className="mt-2 text-muted-foreground">
          Take a moment to learn about the features and customize your
          experience
        </p>
      </div>
      <OnboardingSteps steps={steps} onComplete={handleComplete} />
    </div>
  );
}
