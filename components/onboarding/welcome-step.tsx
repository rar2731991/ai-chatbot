"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface WelcomeStepProps {
  onNext: () => void;
  userEmail: string;
}

export function WelcomeStep({ onNext, userEmail }: WelcomeStepProps) {
  return (
    <Card className="border-none shadow-lg">
      <CardContent className="pt-12 pb-8">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
            <svg
              className="size-10 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="font-bold text-3xl tracking-tight">
              Welcome to AI Chatbot!
            </h1>
            <p className="text-muted-foreground text-lg">
              Hi {userEmail.split("@")[0]}, let's get you started
            </p>
          </div>

          <div className="max-w-md space-y-4 text-muted-foreground">
            <p>
              You're about to experience a powerful AI assistant that can help
              you with coding, writing, analysis, and much more.
            </p>
            <p>
              Let's take a quick tour to show you what's possible and help you
              get the most out of your experience.
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-center pb-12">
        <Button onClick={onNext} size="lg" className="px-8">
          Get Started
        </Button>
      </CardFooter>
    </Card>
  );
}
