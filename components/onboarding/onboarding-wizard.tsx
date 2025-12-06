"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { WelcomeStep } from "./welcome-step";
import { FeaturesStep } from "./features-step";
import { PreferencesStep } from "./preferences-step";
import { CompleteStep } from "./complete-step";

export type OnboardingStep = "welcome" | "features" | "preferences" | "complete";

export interface OnboardingWizardProps {
  userId: string;
  userEmail: string;
}

export function OnboardingWizard({ userId, userEmail }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");

  const handleNext = () => {
    if (currentStep === "welcome") {
      setCurrentStep("features");
    } else if (currentStep === "features") {
      setCurrentStep("preferences");
    } else if (currentStep === "preferences") {
      setCurrentStep("complete");
    }
  };

  const handleBack = () => {
    if (currentStep === "features") {
      setCurrentStep("welcome");
    } else if (currentStep === "preferences") {
      setCurrentStep("features");
    }
  };

  const handleSkip = () => {
    setCurrentStep("complete");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {currentStep === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <WelcomeStep onNext={handleNext} userEmail={userEmail} />
            </motion.div>
          )}

          {currentStep === "features" && (
            <motion.div
              key="features"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <FeaturesStep onNext={handleNext} onBack={handleBack} />
            </motion.div>
          )}

          {currentStep === "preferences" && (
            <motion.div
              key="preferences"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <PreferencesStep
                onNext={handleNext}
                onBack={handleBack}
                onSkip={handleSkip}
              />
            </motion.div>
          )}

          {currentStep === "complete" && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CompleteStep userId={userId} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
