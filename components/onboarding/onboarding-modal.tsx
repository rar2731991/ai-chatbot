"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MessageSquare, Sparkles, FileText, Settings } from "lucide-react";

interface OnboardingModalProps {
  onComplete: () => void;
  onSkip: () => void;
}

const onboardingSteps = [
  {
    title: "Welcome to AI Chatbot",
    description: "Your intelligent assistant powered by advanced AI",
    icon: Sparkles,
    content: "Start conversations naturally and get intelligent responses. Whether you need help with coding, writing, or general questions, I'm here to assist you.",
  },
  {
    title: "Rich Conversations",
    description: "Chat with context and memory",
    icon: MessageSquare,
    content: "Your conversations are saved automatically. You can return to any chat at any time. The AI remembers context within each conversation for more coherent interactions.",
  },
  {
    title: "Multimodal Support",
    description: "Share files and get comprehensive help",
    icon: FileText,
    content: "Upload images, documents, and code files to get specific help. The AI can analyze and provide insights on various file types.",
  },
  {
    title: "Customize Your Experience",
    description: "Choose from multiple AI models",
    icon: Settings,
    content: "Select different AI models based on your needs. Adjust settings like chat visibility and manage your conversation history from the sidebar.",
  },
];

export function OnboardingModal({ onComplete, onSkip }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onSkip();
  };

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;
  const isLastStep = currentStep === onboardingSteps.length - 1;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <Card className="w-full max-w-2xl mx-4 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSkip}>
              Skip
            </Button>
          </div>
        </CardHeader>

        <CardContent className="min-h-[200px] relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="text-muted-foreground leading-relaxed"
            >
              {step.content}
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-8">
            {onboardingSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentStep ? 1 : -1);
                  setCurrentStep(index);
                }}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentStep
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
              />
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          <div className="text-sm text-muted-foreground">
            {currentStep + 1} of {onboardingSteps.length}
          </div>
          <Button onClick={handleNext}>
            {isLastStep ? "Get Started" : "Next"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
