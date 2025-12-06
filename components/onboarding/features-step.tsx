"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, FileText, MessageSquare, Zap } from "lucide-react";

interface FeaturesStepProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export function FeaturesStep({ onNext, onBack, onSkip }: FeaturesStepProps) {
  const features = [
    {
      icon: MessageSquare,
      title: "Interactive Chat",
      description: "Have natural conversations with AI. Ask questions, get explanations, and explore ideas together.",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Code,
      title: "Code Editor",
      description: "Write, edit, and execute code directly in the chat. Supports multiple programming languages.",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: FileText,
      title: "Document Creation",
      description: "Generate and edit documents, spreadsheets, and other artifacts with AI assistance.",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: Zap,
      title: "Smart Suggestions",
      description: "Get contextual suggestions and quick actions to enhance your productivity.",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  return (
    <Card className="border-2">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Powerful Features</CardTitle>
        <CardDescription>
          Discover what you can do with your AI assistant
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="flex gap-4 rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
            >
              <div className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${feature.bgColor}`}>
                <Icon className={`size-6 ${feature.color}`} />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-2">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button variant="ghost" onClick={onSkip}>
            Skip tour
          </Button>
        </div>
        <Button onClick={onNext}>
          Continue
        </Button>
      </CardFooter>
    </Card>
  );
}
