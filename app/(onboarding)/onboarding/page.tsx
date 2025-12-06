"use client";

import { Button } from "@/components/ui/button";
import { OnboardingCard } from "@/components/onboarding-card";
import { OnboardingProgress } from "@/components/onboarding-progress";
import { FeatureHighlight } from "@/components/feature-highlight";
import {
  MessageSquareIcon,
  SparklesIcon,
  FileTextIcon,
  ZapIcon,
  ArrowRightIcon,
  EyeIcon,
  BotIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { completeOnboarding } from "../actions";
import { toast } from "sonner";

const TOTAL_STEPS = 4;

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleting, setIsCompleting] = useState(false);

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = async () => {
    setIsCompleting(true);
    const result = await completeOnboarding();
    if (result.success) {
      router.push("/");
    } else {
      toast.error(result.error || "Failed to skip onboarding");
      setIsCompleting(false);
    }
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    const result = await completeOnboarding();
    if (result.success) {
      router.push("/");
    } else {
      toast.error(result.error || "Failed to complete onboarding");
      setIsCompleting(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <OnboardingProgress currentStep={currentStep} totalSteps={TOTAL_STEPS} />

      {currentStep === 1 && (
        <OnboardingCard>
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-blue-100 p-4">
                <SparklesIcon className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="mb-4 text-3xl font-bold">Welcome to Chat SDK</h1>
            <p className="mb-8 text-lg text-muted-foreground">
              A powerful AI chatbot application built with the latest
              technologies. Let us show you around!
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={handleSkip} disabled={isCompleting}>
                Skip Tour
              </Button>
              <Button onClick={handleNext}>
                Get Started <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </OnboardingCard>
      )}

      {currentStep === 2 && (
        <OnboardingCard>
          <h2 className="mb-6 text-2xl font-bold">Key Features</h2>
          <div className="mb-8 space-y-4">
            <FeatureHighlight
              icon={MessageSquareIcon}
              title="Intelligent Conversations"
              description="Chat with advanced AI models that understand context and provide helpful responses."
            />
            <FeatureHighlight
              icon={BotIcon}
              title="Multiple AI Models"
              description="Choose from various AI models including Grok 2 Vision and Grok 3 Mini for different use cases."
            />
            <FeatureHighlight
              icon={FileTextIcon}
              title="Document Creation"
              description="Generate and edit documents, code, spreadsheets, and more directly in your conversations."
            />
            <FeatureHighlight
              icon={EyeIcon}
              title="Privacy Controls"
              description="Set your chats as public or private to control who can see your conversations."
            />
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext}>
              Next <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </OnboardingCard>
      )}

      {currentStep === 3 && (
        <OnboardingCard>
          <h2 className="mb-6 text-2xl font-bold">How It Works</h2>
          <div className="mb-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                1
              </div>
              <div>
                <h3 className="mb-2 font-semibold">Start a Conversation</h3>
                <p className="text-sm text-muted-foreground">
                  Click the "New Chat" button or simply start typing your message
                  in the chat interface.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                2
              </div>
              <div>
                <h3 className="mb-2 font-semibold">Select Your Model</h3>
                <p className="text-sm text-muted-foreground">
                  Choose from available AI models based on your needs. Each model
                  has different capabilities and strengths.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                3
              </div>
              <div>
                <h3 className="mb-2 font-semibold">Get Instant Responses</h3>
                <p className="text-sm text-muted-foreground">
                  Receive AI-powered responses in real-time. Create documents, get
                  code suggestions, and more.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
            <Button onClick={handleNext}>
              Next <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </OnboardingCard>
      )}

      {currentStep === 4 && (
        <OnboardingCard>
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-green-100 p-4">
                <ZapIcon className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h2 className="mb-4 text-2xl font-bold">You're All Set!</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              You're ready to start chatting. Your conversation history will be
              saved in the sidebar, and you can access your chats anytime.
            </p>
            <div className="mb-8 rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <strong>Pro Tip:</strong> You can always access this tour again
                from your user menu in the sidebar.
              </p>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button onClick={handleComplete} disabled={isCompleting}>
                {isCompleting ? "Completing..." : "Start Chatting"}
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </OnboardingCard>
      )}
    </div>
  );
}
