"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface FeaturesStepProps {
  onNext: () => void;
  onBack: () => void;
}

const features = [
  {
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Code Generation",
    description: "Generate, edit, and debug code in multiple programming languages",
  },
  {
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Document Creation",
    description: "Create and edit documents, spreadsheets, and rich text content",
  },
  {
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Image Understanding",
    description: "Upload and analyze images with AI-powered vision capabilities",
  },
  {
    icon: (
      <svg
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Chat History",
    description: "Access your previous conversations and continue where you left off",
  },
];

export function FeaturesStep({ onNext, onBack }: FeaturesStepProps) {
  return (
    <Card className="border-none shadow-lg">
      <CardContent className="pt-12 pb-8">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-bold text-2xl tracking-tight">
              Powerful Features at Your Fingertips
            </h2>
            <p className="text-muted-foreground">
              Here's what you can do with AI Chatbot
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between pb-8">
        <Button onClick={onBack} variant="outline">
          Back
        </Button>
        <Button onClick={onNext}>Continue</Button>
      </CardFooter>
    </Card>
  );
}
