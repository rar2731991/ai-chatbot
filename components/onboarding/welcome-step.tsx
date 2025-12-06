"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface WelcomeStepProps {
  onNext: () => void;
  onSkip: () => void;
}

export function WelcomeStep({ onNext, onSkip }: WelcomeStepProps) {
  return (
    <Card className="border-2">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
          <Sparkles className="size-8 text-primary" />
        </div>
        <CardTitle className="text-3xl">Welcome to AI Chatbot!</CardTitle>
        <CardDescription className="text-base">
          Let's take a quick tour to help you get started with your AI assistant
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-muted p-6 text-center">
          <p className="text-muted-foreground">
            This chatbot is powered by advanced AI models and comes with powerful features
            like code editing, document creation, and intelligent conversations.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="mb-2 text-2xl">💬</div>
            <h3 className="mb-1 font-semibold text-sm">Smart Conversations</h3>
            <p className="text-muted-foreground text-xs">
              Natural, context-aware responses
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="mb-2 text-2xl">⚡</div>
            <h3 className="mb-1 font-semibold text-sm">Powerful Tools</h3>
            <p className="text-muted-foreground text-xs">
              Code editor, sheets, and more
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4 text-center">
            <div className="mb-2 text-2xl">🎨</div>
            <h3 className="mb-1 font-semibold text-sm">Create Artifacts</h3>
            <p className="text-muted-foreground text-xs">
              Generate documents and code
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" onClick={onSkip}>
          Skip tour
        </Button>
        <Button onClick={onNext}>
          Get started
        </Button>
      </CardFooter>
    </Card>
  );
}
