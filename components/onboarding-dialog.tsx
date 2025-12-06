"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface OnboardingDialogProps {
  open: boolean;
  onComplete: () => void;
}

const onboardingSteps = [
  {
    title: "Welcome to Chat SDK",
    description:
      "An AI-powered chatbot that can help you with questions, write code, create documents, and much more. Let's take a quick tour!",
  },
  {
    title: "Switch AI Models",
    description:
      "Use the model selector in the top bar to switch between different AI models like Grok Vision for image analysis or Grok Reasoning for complex problem-solving.",
  },
  {
    title: "Create Artifacts",
    description:
      "Ask the AI to create documents, write code, or generate spreadsheets. These artifacts will appear in a side panel where you can edit and save them.",
  },
  {
    title: "Attach Files",
    description:
      "Click the attachment icon in the input area to upload images or documents. The AI can analyze images, read documents, and answer questions about them.",
  },
  {
    title: "Manage Your Chats",
    description:
      "Access your chat history in the sidebar. You can create new chats, search previous conversations, and toggle between public and private visibility.",
  },
];

export function OnboardingDialog({ open, onComplete }: OnboardingDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep === onboardingSteps.length - 1;
  const step = onboardingSteps[currentStep];

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl">{step.title}</AlertDialogTitle>
          <AlertDialogDescription className="text-base pt-2">
            {step.description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex items-center justify-center gap-2 py-4">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        <AlertDialogFooter className="flex-row justify-between sm:justify-between">
          <Button variant="ghost" onClick={handleSkip}>
            Skip
          </Button>
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Back
              </Button>
            )}
            <AlertDialogAction onClick={handleNext}>
              {isLastStep ? "Get Started" : "Next"}
            </AlertDialogAction>
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
