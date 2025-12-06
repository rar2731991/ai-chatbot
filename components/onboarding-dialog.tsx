"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { MessageSquare, Sparkles, FileText, Zap } from "lucide-react";

interface OnboardingDialogProps {
  open: boolean;
  onComplete: () => void;
}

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
      "Chat with advanced AI models to get answers, generate content, and solve problems. Your conversations are saved automatically.",
    icon: MessageSquare,
  },
  {
    title: "Create Artifacts",
    description:
      "Generate code, documents, and visualizations that appear in a dedicated panel. Edit and refine them in real-time.",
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
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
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
          <AlertDialogTitle className="text-center text-2xl">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentStep}
                animate="center"
                custom={direction}
                exit="exit"
                initial="enter"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                variants={variants}
              >
                {currentStepData.title}
              </motion.div>
            </AnimatePresence>
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={`desc-${currentStep}`}
                animate="center"
                custom={direction}
                exit="exit"
                initial="enter"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                variants={variants}
              >
                {currentStepData.description}
              </motion.div>
            </AnimatePresence>
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 py-4">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentStep
                  ? "w-8 bg-primary"
                  : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2">
          <Button
            onClick={handleSkip}
            size="sm"
            type="button"
            variant="ghost"
          >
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
