"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, MessageSquare, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type OnboardingDialogProps = {
  open: boolean;
  onComplete: () => void;
};

const steps = [
  {
    title: "Welcome to AI Chat! 👋",
    description:
      "Let's take a quick tour to help you get started with your AI assistant.",
    icon: Sparkles,
  },
  {
    title: "Powerful Conversations",
    description:
      "Chat with advanced AI models to get answers, generate ideas, and solve problems. Your conversations are saved automatically.",
    icon: MessageSquare,
  },
  {
    title: "Create Artifacts",
    description:
      "Generate code, documents, and visualizations. Edit them in real-time with AI assistance and export when ready.",
    icon: FileText,
  },
  {
    title: "Ready to Start!",
    description:
      "You're all set! Start chatting by typing a message below. You can change models and settings anytime.",
    icon: Zap,
  },
];

export function OnboardingDialog({ open, onComplete }: OnboardingDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Icon className="size-8 text-primary" />
          </div>
          <div className="relative h-32 overflow-hidden">
            <AnimatePresence custom={direction} initial={false} mode="wait">
              <motion.div
                animate="center"
                className="absolute w-full"
                custom={direction}
                exit="exit"
                initial="enter"
                key={currentStep}
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                variants={variants}
              >
                <AlertDialogTitle className="text-center text-2xl">
                  {currentStepData.title}
                </AlertDialogTitle>
                <AlertDialogDescription className="mt-4 text-center text-base">
                  {currentStepData.description}
                </AlertDialogDescription>
              </motion.div>
            </AnimatePresence>
          </div>
        </AlertDialogHeader>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 py-4">
          {steps.map((step, index) => (
            <button
              className={`size-2 rounded-full transition-all ${
                index === currentStep
                  ? "w-8 bg-primary"
                  : "bg-muted-foreground/30"
              }`}
              key={step.title}
              onClick={() => {
                setDirection(index > currentStep ? 1 : -1);
                setCurrentStep(index);
              }}
              type="button"
            />
          ))}
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-between gap-2">
          <Button onClick={handleSkip} size="sm" type="button" variant="ghost">
            Skip
          </Button>
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button
                onClick={handlePrevious}
                size="sm"
                type="button"
                variant="outline"
              >
                Previous
              </Button>
            )}
            <Button onClick={handleNext} size="sm" type="button">
              {currentStep === steps.length - 1 ? "Get Started" : "Next"}
            </Button>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
