"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

interface CompleteStepProps {
  onComplete: () => void;
  onBack: () => void;
}

export function CompleteStep({ onComplete, onBack }: CompleteStepProps) {
  return (
    <Card className="border-2">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-500/10">
          <CheckCircle2 className="size-8 text-green-500" />
        </div>
        <CardTitle className="text-3xl">You're All Set!</CardTitle>
        <CardDescription className="text-base">
          Ready to start your AI-powered journey
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg bg-muted p-6 text-center">
          <p className="mb-4 text-muted-foreground">
            You now have access to all the powerful features of the AI Chatbot.
            Start a conversation and explore what's possible!
          </p>
        </div>
        
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Quick tips to get started:</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-primary">•</span>
              <span>Try asking questions or requesting help with tasks</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-primary">•</span>
              <span>Use the sidebar to access your chat history</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-primary">•</span>
              <span>Create artifacts like code, documents, and spreadsheets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-primary">•</span>
              <span>Switch between different AI models for various tasks</span>
            </li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onComplete} size="lg">
          Start chatting
        </Button>
      </CardFooter>
    </Card>
  );
}
