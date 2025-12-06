"use client";

import {
  FileText,
  History,
  MessageSquare,
  Sparkles,
  UserCircle,
} from "lucide-react";
import type * as React from "react";
import type { OnboardingStep } from "@/hooks/use-onboarding";

function StepContent({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ElementType;
  title: string;
  items: string[];
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
      <ul className="space-y-3 pl-2">
        {items.map((item) => (
          <li className="flex items-start gap-3" key={item}>
            <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
            <span className="text-muted-foreground text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const onboardingSteps: OnboardingStep[] = [
  {
    title: "Welcome to AI Chat",
    description:
      "Let's take a quick tour to help you get started with our AI-powered chatbot.",
    content: (
      <StepContent
        icon={Sparkles}
        items={[
          "Have natural conversations with advanced AI models",
          "Get help with coding, writing, research, and more",
          "Create and edit documents, code, spreadsheets, and images",
          "Save your chat history and revisit conversations anytime",
        ]}
        title="What You Can Do"
      />
    ),
  },
  {
    title: "Start Chatting",
    description:
      "Type your message in the input box at the bottom and press Enter to send.",
    content: (
      <StepContent
        icon={MessageSquare}
        items={[
          "Type your questions or prompts in the message input area",
          "Use suggested actions to get started quickly with example prompts",
          "Switch between different AI models using the model selector",
          "Attach files or images to your messages for context",
        ]}
        title="Chat Interface"
      />
    ),
  },
  {
    title: "Create Artifacts",
    description:
      "The AI can generate documents, code, and more that appear in a separate panel.",
    content: (
      <StepContent
        icon={FileText}
        items={[
          "Ask the AI to create documents, code snippets, or spreadsheets",
          "Artifacts appear in a side panel for easy viewing and editing",
          "Edit artifacts directly or ask the AI to make changes",
          "Export or save your artifacts for later use",
        ]}
        title="Artifact Features"
      />
    ),
  },
  {
    title: "Chat History & Settings",
    description:
      "Access your previous conversations and customize your experience.",
    content: (
      <StepContent
        icon={History}
        items={[
          "View all your past conversations in the sidebar",
          "Toggle between private and public chat visibility",
          "Search through your chat history to find previous conversations",
          "Customize your settings and preferences in the user menu",
        ]}
        title="History & Options"
      />
    ),
  },
  {
    title: "Guest vs Registered Users",
    description:
      "You're currently using the app as a guest. Here's what you should know.",
    content: (
      <StepContent
        icon={UserCircle}
        items={[
          "Guest users can use all features but history may not persist",
          "Register for an account to save your chat history permanently",
          "Registered users get access to additional models and features",
          "You can upgrade to a registered account anytime from the user menu",
        ]}
        title="Account Benefits"
      />
    ),
  },
];
