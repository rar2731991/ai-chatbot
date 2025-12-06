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
      "Start chatting by typing your message below. You can change models, manage your chat history, and customize settings anytime.",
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
      <AlertDialogContent className="max-w-md sm:max-w-lg">
        <AlertDialogHeader>
          <div className="mb-4 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              className="rounded-full bg-primary/10 p-4"
              transition={{ duration: 0.5 }}
            >
              <Icon className="size-8 text-primary" />
            </motion.div>
          </div>

          <div className="relative min-h-[120px] overflow-hidden">
            <AnimatePresence custom={direction} initial={false} mode="wait">
              <motion.div
                animate="center"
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
                <AlertDialogTitle className="text-center text-2xl">
                  {currentStepData.title}
                </AlertDialogTitle>
                <AlertDialogDescription className="mt-4 text-center text-base">
                  {currentStepData.description}
                </AlertDialogDescription>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Indicators */}
          <div className="mt-6 flex justify-center gap-2">
            {steps.map((_, index) => (
              <motion.div
                animate={{
                  scale: index === currentStep ? 1.2 : 1,
                  backgroundColor:
                    index === currentStep
                      ? "hsl(var(--primary))"
                      : "hsl(var(--muted))",
                }}
                className="size-2 rounded-full"
                key={index}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex items-center justify-between gap-2">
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
                {isLastStep ? "Get Started" : "Next"}
              </Button>
            </div>
          </div>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}
