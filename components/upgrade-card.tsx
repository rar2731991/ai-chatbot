"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function UpgradeCard({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-2xl rounded-lg border bg-muted/50 p-4 md:p-6",
        className
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-medium text-sm md:text-base">
            This task might be too complex for free models
          </h3>
          <p className="text-muted-foreground text-xs md:text-sm">
            For better success and higher-quality output, switch to Pro models or
            continue with the free version.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="flex-1 text-sm"
            onClick={() => {
              // Continue with free - just close/dismiss the card
              // The user can continue sending messages
            }}
            variant="outline"
          >
            Continue with free
          </Button>
          <Button
            className="flex-1 text-sm"
            onClick={() => {
              // Redirect to login/signup page to upgrade to pro
              router.push("/login");
            }}
          >
            Upgrade to pro models
          </Button>
        </div>
      </div>
    </div>
  );
}
