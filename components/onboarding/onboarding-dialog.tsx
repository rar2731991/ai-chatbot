"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { type OnboardingStep, useOnboarding } from "@/hooks/use-onboarding";

type OnboardingDialogProps = {
  steps: OnboardingStep[];
  isOpen: boolean;
  onComplete: () => void;
  onSkip: () => void;
};

export function OnboardingDialog({
  steps,
  isOpen,
  onComplete,
  onSkip,
}: OnboardingDialogProps) {
  const {
    currentStep,
    isFirstStep,
    isLastStep,
    progress,
    nextStep,
    prevStep,
    goToStep,
  } = useOnboarding(steps);

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      nextStep();
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="max-w-2xl">
        <AlertDialogHeader>
          <div className="mb-2 flex items-center justify-between">
            <AlertDialogTitle className="text-2xl">
              {currentStepData?.title}
            </AlertDialogTitle>
            <Button
              className="h-8 w-8"
              onClick={onSkip}
              size="icon"
              variant="ghost"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <Progress className="h-2" value={progress} />
          <div className="mt-2 flex items-center justify-between text-muted-foreground text-xs">
            <span>
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
        </AlertDialogHeader>

        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            initial={{ opacity: 0, x: 20 }}
            key={currentStep}
            transition={{ duration: 0.3 }}
          >
            <AlertDialogDescription className="mt-4 text-base">
              {currentStepData?.description}
            </AlertDialogDescription>
            <div className="mt-6">{currentStepData?.content}</div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-2">
          <Button
            className="gap-1"
            disabled={isFirstStep}
            onClick={prevStep}
            variant="outline"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex gap-1">
            {steps.map((_, index) => (
              <button
                aria-label={`Go to step ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === currentStep
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                key={index}
                onClick={() => goToStep(index)}
              />
            ))}
          </div>

          <Button className="gap-1" onClick={handleNext}>
            {isLastStep ? "Get Started" : "Next"}
            {!isLastStep && <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        <div className="mt-4 text-center">
          <button
            className="text-muted-foreground text-sm transition-colors hover:text-foreground"
            onClick={onSkip}
          >
            Skip tutorial
          </button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
