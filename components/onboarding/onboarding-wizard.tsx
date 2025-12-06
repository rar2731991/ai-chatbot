"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { WelcomeStep } from "./welcome-step";
import { FeaturesStep } from "./features-step";
import { CompleteStep } from "./complete-step";

export type OnboardingStep = "welcome" | "features" | "complete";

interface OnboardingWizardProps {
  onComplete: () => void;
  onSkip: () => void;
}

export function OnboardingWizard({ onComplete, onSkip }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");

  const handleNext = () => {
    if (currentStep === "welcome") {
      setCurrentStep("features");
    } else if (currentStep === "features") {
      setCurrentStep("complete");
    }
  };

  const handleBack = () => {
    if (currentStep === "features") {
      setCurrentStep("welcome");
    } else if (currentStep === "complete") {
      setCurrentStep("features");
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case "welcome":
        return (
          <WelcomeStep
            onNext={handleNext}
            onSkip={onSkip}
          />
        );
      case "features":
        return (
          <FeaturesStep
            onNext={handleNext}
            onBack={handleBack}
            onSkip={onSkip}
          />
        );
      case "complete":
        return (
          <CompleteStep
            onComplete={onComplete}
            onBack={handleBack}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
