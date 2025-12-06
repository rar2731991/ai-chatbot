"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useTheme } from "next-themes";
import { useState } from "react";

interface PreferencesStepProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export function PreferencesStep({
  onNext,
  onBack,
  onSkip,
}: PreferencesStepProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(resolvedTheme || "system");

  const handleThemeChange = (theme: string) => {
    setSelectedTheme(theme);
    setTheme(theme);
  };

  return (
    <Card className="border-none shadow-lg">
      <CardContent className="pt-12 pb-8">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-bold text-2xl tracking-tight">
              Customize Your Experience
            </h2>
            <p className="text-muted-foreground">
              Set your preferences (you can change these later)
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-base">Choose Your Theme</Label>
              <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => handleThemeChange("light")}
                  className={`flex flex-col items-center gap-3 rounded-lg border-2 p-4 transition-all hover:border-primary ${
                    selectedTheme === "light"
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-white border-2 border-zinc-200">
                    <svg
                      className="size-6 text-yellow-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="font-medium text-sm">Light</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleThemeChange("dark")}
                  className={`flex flex-col items-center gap-3 rounded-lg border-2 p-4 transition-all hover:border-primary ${
                    selectedTheme === "dark"
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-zinc-900 border-2 border-zinc-700">
                    <svg
                      className="size-6 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="font-medium text-sm">Dark</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleThemeChange("system")}
                  className={`flex flex-col items-center gap-3 rounded-lg border-2 p-4 transition-all hover:border-primary ${
                    selectedTheme === "system"
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-white to-zinc-900 border-2 border-zinc-400">
                    <svg
                      className="size-6 text-zinc-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="font-medium text-sm">System</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between pb-8">
        <Button onClick={onBack} variant="outline">
          Back
        </Button>
        <div className="flex gap-2">
          <Button onClick={onSkip} variant="ghost">
            Skip
          </Button>
          <Button onClick={onNext}>Continue</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
