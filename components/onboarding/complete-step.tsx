"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { completeOnboarding } from "@/app/(auth)/onboarding/actions";
import { toast } from "@/components/toast";

interface CompleteStepProps {
  userId: string;
}

export function CompleteStep({ userId }: CompleteStepProps) {
  const router = useRouter();
  const { update } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      await completeOnboarding(userId);
      // Update the session to reflect onboarding completion
      await update();
      toast({
        type: "success",
        description: "Welcome aboard! Let's start chatting.",
      });
      router.push("/");
      router.refresh();
    } catch (error) {
      toast({
        type: "error",
        description: "Something went wrong. Please try again.",
      });
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-lg">
      <CardContent className="pt-12 pb-8">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600">
            <svg
              className="size-10 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-3xl tracking-tight">
              You're All Set!
            </h2>
            <p className="text-muted-foreground text-lg">
              Ready to start your AI-powered journey
            </p>
          </div>

          <div className="max-w-md space-y-4 text-muted-foreground">
            <p>
              You're now ready to explore the full power of AI Chatbot. Start a
              conversation, create documents, generate code, or analyze data.
            </p>
            <p className="font-medium text-foreground">
              The possibilities are endless!
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-lg border bg-muted/50 p-4 text-left text-sm">
            <p className="font-semibold">💡 Quick Tip:</p>
            <p className="text-muted-foreground">
              Try asking: "Help me write a Python function to sort a list" or
              "Create a simple landing page with HTML and CSS"
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-center pb-12">
        <Button
          onClick={handleComplete}
          size="lg"
          className="px-8"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Start Chatting"}
        </Button>
      </CardFooter>
    </Card>
  );
}
