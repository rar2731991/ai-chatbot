"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckIcon,
  HistoryIcon,
  MessageSquareIcon,
  SparklesIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type OnboardingDialogProps = {
  open: boolean;
  onComplete: () => void;
  onSkip: () => void;
};

const onboardingSteps = [
  {
    title: "Welcome to AI Chatbot!",
    description:
      "Let's take a quick tour to help you get started with your new AI assistant.",
    icon: SparklesIcon,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          This chatbot is powered by advanced AI models to help you with various
          tasks, from answering questions to generating content and code.
        </p>
        <div className="rounded-lg bg-muted p-4">
          <p className="font-medium text-sm">✨ What you can do:</p>
          <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
            <li>• Ask questions and get intelligent responses</li>
            <li>• Generate and edit documents</li>
            <li>• Create code and visualizations</li>
            <li>• Work with multiple AI models</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "Start a Conversation",
    description: "Simply type your message and press Enter or click Send.",
    icon: MessageSquareIcon,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          The chat interface is your main workspace. Type naturally and the AI
          will understand your intent.
        </p>
        <div className="rounded-lg border-2 border-muted-foreground/25 border-dashed p-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                1
              </div>
              <div>
                <p className="font-medium text-sm">Type your message</p>
                <p className="text-muted-foreground text-xs">
                  Use the input box at the bottom of the screen
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                2
              </div>
              <div>
                <p className="font-medium text-sm">Get AI responses</p>
                <p className="text-muted-foreground text-xs">
                  The AI will respond in real-time with helpful information
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                3
              </div>
              <div>
                <p className="font-medium text-sm">Continue the conversation</p>
                <p className="text-muted-foreground text-xs">
                  Ask follow-up questions or explore new topics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Explore Features",
    description: "Discover powerful features to enhance your experience.",
    icon: HistoryIcon,
    content: (
      <div className="space-y-4">
        <div className="grid gap-3">
          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MessageSquareIcon className="size-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">Chat History</h4>
                <p className="text-muted-foreground text-xs">
                  Access your previous conversations from the sidebar
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <SparklesIcon className="size-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">AI Models</h4>
                <p className="text-muted-foreground text-xs">
                  Switch between different AI models for various tasks
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <CheckIcon className="size-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">Artifacts</h4>
                <p className="text-muted-foreground text-xs">
                  Create and edit documents, code, and visualizations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "You're All Set!",
    description: "Start chatting and explore the possibilities.",
    icon: CheckIcon,
    content: (
      <div className="space-y-4">
        <div className="rounded-lg bg-primary/10 p-6 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckIcon className="size-8" />
          </div>
          <p className="font-medium">Ready to get started!</p>
          <p className="mt-2 text-muted-foreground text-sm">
            You can now start chatting with your AI assistant. Feel free to ask
            anything!
          </p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <p className="font-medium text-sm">💡 Pro Tips:</p>
          <ul className="mt-2 space-y-1 text-muted-foreground text-sm">
            <li>• Be specific in your questions for better responses</li>
            <li>
              • Use the model selector to choose the best AI for your task
            </li>
            <li>• Your chat history is automatically saved</li>
            <li>• You can regenerate responses if needed</li>
          </ul>
        </div>
      </div>
    ),
  },
];

export function OnboardingDialog({
  open,
  onComplete,
  onSkip,
}: OnboardingDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;
  const isLastStep = currentStep === onboardingSteps.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setCurrentStep((prev) => prev - 1);
  };

  const handleSkip = () => {
    onSkip();
  };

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
    <Dialog
      onOpenChange={() => {
        // Prevent closing the dialog
      }}
      open={open}
    >
      <DialogContent className="max-w-2xl" hideCloseButton>
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-6 text-primary" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-left">{step.title}</DialogTitle>
              <DialogDescription className="text-left">
                {step.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="relative min-h-[300px] overflow-hidden">
          <AnimatePresence custom={direction} initial={false} mode="wait">
            <motion.div
              animate="center"
              className="w-full"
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
              {step.content}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {onboardingSteps.map((stepItem, index) => (
              <div
                className={`h-1.5 rounded-full transition-all ${
                  index === currentStep
                    ? "w-8 bg-primary"
                    : "w-1.5 bg-muted-foreground/25"
                }`}
                key={`indicator-${stepItem.title}`}
              />
            ))}
          </div>
          <div className="text-muted-foreground text-sm">
            {currentStep + 1} / {onboardingSteps.length}
          </div>
        </div>

        <DialogFooter className="flex-row justify-between sm:justify-between">
          <Button onClick={handleSkip} type="button" variant="ghost">
            Skip Tour
          </Button>
          <div className="flex gap-2">
            {!isFirstStep && (
              <Button onClick={handleBack} type="button" variant="outline">
                Back
              </Button>
            )}
            <Button onClick={handleNext} type="button">
              {isLastStep ? "Get Started" : "Next"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
