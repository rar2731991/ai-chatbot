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
      "Chat with advanced AI models to get answers, brainstorm ideas, or solve complex problems. Your conversations are saved automatically.",
    icon: MessageSquare,
  },
  {
    title: "Create Artifacts",
    description:
      "Generate code, documents, and visualizations. Edit them in real-time with AI assistance and export when ready.",
    icon: FileText,
  },
  {
    title: "You're All Set! 🚀",
    description:
      "Start chatting by typing a message below. You can change models, manage your chat history, and customize settings anytime.",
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
  const isLastStep = currentStep === steps.length - 1;

  const slideVariants = {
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
      <AlertDialogContent className="max-w-2xl">
        <AlertDialogHeader>
          <div className="flex items-center justify-between">
            <AlertDialogTitle className="text-2xl">
              Getting Started
            </AlertDialogTitle>
            <Button
              className="text-muted-foreground hover:text-foreground"
              onClick={handleSkip}
              size="sm"
              variant="ghost"
            >
              Skip
            </Button>
          </div>
        </AlertDialogHeader>

        <div className="relative min-h-[280px] overflow-hidden">
          <AnimatePresence custom={direction} initial={false} mode="wait">
            <motion.div
              animate="center"
              className="flex flex-col items-center justify-center space-y-6 py-8"
              custom={direction}
              exit="exit"
              initial="enter"
              key={currentStep}
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              variants={slideVariants}
            >
              <motion.div
                animate={{ scale: 1, rotate: 0 }}
                className="flex size-20 items-center justify-center rounded-full bg-primary/10"
                initial={{ scale: 0, rotate: -180 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <Icon className="size-10 text-primary" />
              </motion.div>

              <div className="space-y-3 text-center">
                <AlertDialogTitle className="text-2xl">
                  {currentStepData.title}
                </AlertDialogTitle>
                <AlertDialogDescription className="mx-auto max-w-md text-base">
                  {currentStepData.description}
                </AlertDialogDescription>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicators */}
        <div className="flex items-center justify-center gap-2 py-4">
          {steps.map((step, index) => (
            <button
              className={`h-2 rounded-full transition-all ${
                index === currentStep
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30"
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

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-3">
          <Button
            disabled={currentStep === 0}
            onClick={handlePrevious}
            size="lg"
            variant="outline"
          >
            Previous
          </Button>
          <Button onClick={handleNext} size="lg">
            {isLastStep ? "Get Started" : "Next"}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
