"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageSquare,
  Upload,
  Sparkles,
  Code,
  FileText,
  Check,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { completeOnboarding, updateOnboardingStep } from "./actions";

const onboardingSteps = [
  {
    id: "welcome",
    title: "Welcome to Chat SDK",
    description:
      "Your AI-powered chat assistant built with Next.js and Vercel AI SDK",
    icon: MessageSquare,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          This is a powerful AI chatbot that can help you with:
        </p>
        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Answering questions and providing information</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Writing and analyzing code</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Creating and editing documents</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span>Processing files and images</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "models",
    title: "Choose Your AI Model",
    description: "Switch between different AI models for different tasks",
    icon: Sparkles,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          You can select from various AI models in the input area:
        </p>
        <div className="space-y-3">
          <Card className="p-4">
            <h4 className="font-medium mb-1">GPT-4o</h4>
            <p className="text-sm text-muted-foreground">
              Great for general tasks, reasoning, and code generation
            </p>
          </Card>
          <Card className="p-4">
            <h4 className="font-medium mb-1">Claude 3.5 Sonnet</h4>
            <p className="text-sm text-muted-foreground">
              Excellent for writing, analysis, and complex reasoning
            </p>
          </Card>
          <Card className="p-4">
            <h4 className="font-medium mb-1">Grok (Default)</h4>
            <p className="text-sm text-muted-foreground">
              Fast and efficient for quick responses
            </p>
          </Card>
        </div>
      </div>
    ),
  },
  {
    id: "multimodal",
    title: "Upload Files & Images",
    description: "Enhance your conversations with multimodal input",
    icon: Upload,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          You can attach files to your messages:
        </p>
        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-primary" />
            <span>Upload images for visual analysis</span>
          </li>
          <li className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-primary" />
            <span>Share documents for review</span>
          </li>
          <li className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-primary" />
            <span>Attach code files for debugging</span>
          </li>
        </ul>
        <Card className="p-4 bg-muted">
          <p className="text-sm">
            Look for the attachment icon (📎) in the message input area to
            upload files.
          </p>
        </Card>
      </div>
    ),
  },
  {
    id: "artifacts",
    title: "Create Artifacts",
    description: "Generate and edit code, documents, and more",
    icon: Code,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          The AI can create interactive artifacts for you:
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <Code className="w-6 h-6 mb-2 text-primary" />
            <h4 className="font-medium mb-1">Code Editor</h4>
            <p className="text-sm text-muted-foreground">
              Syntax-highlighted code with editing capabilities
            </p>
          </Card>
          <Card className="p-4">
            <FileText className="w-6 h-6 mb-2 text-primary" />
            <h4 className="font-medium mb-1">Documents</h4>
            <p className="text-sm text-muted-foreground">
              Rich text documents with formatting
            </p>
          </Card>
        </div>
        <p className="text-sm text-muted-foreground">
          Try asking: "Write a Python function to calculate fibonacci numbers"
          or "Create a document explaining Next.js"
        </p>
      </div>
    ),
  },
  {
    id: "ready",
    title: "You're All Set!",
    description: "Start chatting with your AI assistant",
    icon: Check,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Here are some suggestions to get you started:
        </p>
        <div className="space-y-2">
          <Card className="p-3 hover:bg-muted cursor-pointer transition-colors">
            <p className="text-sm">
              "What are the advantages of using Next.js?"
            </p>
          </Card>
          <Card className="p-3 hover:bg-muted cursor-pointer transition-colors">
            <p className="text-sm">
              "Write code to demonstrate Dijkstra's algorithm"
            </p>
          </Card>
          <Card className="p-3 hover:bg-muted cursor-pointer transition-colors">
            <p className="text-sm">
              "Help me write an essay about Silicon Valley"
            </p>
          </Card>
        </div>
        <Card className="p-4 bg-primary/10">
          <p className="text-sm">
            Your chat history is saved automatically. Access previous
            conversations from the sidebar.
          </p>
        </Card>
      </div>
    ),
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);
  const router = useRouter();

  const step = onboardingSteps[currentStep];
  const Icon = step.icon;

  const handleNext = async () => {
    if (currentStep < onboardingSteps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      await updateOnboardingStep(onboardingSteps[nextStep].id);
    } else {
      await handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = async () => {
    setIsCompleting(true);
    await completeOnboarding();
    router.push("/");
    router.refresh();
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    await completeOnboarding();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-2xl p-8">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {onboardingSteps.map((s, index) => (
              <div
                key={s.id}
                className={`flex-1 h-1 mx-1 rounded-full transition-colors ${
                  index <= currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Step {currentStep + 1} of {onboardingSteps.length}
          </p>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{step.title}</h2>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>

            <div className="my-8">{step.content}</div>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t">
          <div>
            {currentStep > 0 && (
              <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
          </div>

          <div className="flex gap-2">
            {currentStep < onboardingSteps.length - 1 && (
              <Button variant="outline" onClick={handleSkip}>
                Skip Tutorial
              </Button>
            )}
            <Button onClick={handleNext} disabled={isCompleting}>
              {currentStep === onboardingSteps.length - 1 ? (
                <>
                  Get Started
                  <Check className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
