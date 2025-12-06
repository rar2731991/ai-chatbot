"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";

export function PreferencesStep() {
  const [selectedModel, setSelectedModel] = useState("gpt-4o");
  const [selectedTheme, setSelectedTheme] = useState("system");

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">Choose Your Default AI Model</h3>
          <p className="text-sm text-muted-foreground">
            You can change this later in settings
          </p>
        </div>
        <RadioGroup value={selectedModel} onValueChange={setSelectedModel}>
          <div className="flex items-start space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="gpt-4o" id="gpt-4o" className="mt-0.5" />
            <Label htmlFor="gpt-4o" className="flex-1 cursor-pointer">
              <div className="font-medium">GPT-4o (Recommended)</div>
              <p className="text-sm text-muted-foreground">
                Most capable model with excellent reasoning and creativity
              </p>
            </Label>
          </div>
          <div className="flex items-start space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="gpt-4o-mini" id="gpt-4o-mini" className="mt-0.5" />
            <Label htmlFor="gpt-4o-mini" className="flex-1 cursor-pointer">
              <div className="font-medium">GPT-4o Mini</div>
              <p className="text-sm text-muted-foreground">
                Faster responses, great for quick questions
              </p>
            </Label>
          </div>
          <div className="flex items-start space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="claude-sonnet-4.5" id="claude" className="mt-0.5" />
            <Label htmlFor="claude" className="flex-1 cursor-pointer">
              <div className="font-medium">Claude Sonnet 4.5</div>
              <p className="text-sm text-muted-foreground">
                Excellent for detailed analysis and writing
              </p>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">Appearance</h3>
          <p className="text-sm text-muted-foreground">
            Choose your preferred theme
          </p>
        </div>
        <RadioGroup value={selectedTheme} onValueChange={setSelectedTheme}>
          <div className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="light" id="light" />
            <Label htmlFor="light" className="flex-1 cursor-pointer">
              Light Mode
            </Label>
          </div>
          <div className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="dark" id="dark" />
            <Label htmlFor="dark" className="flex-1 cursor-pointer">
              Dark Mode
            </Label>
          </div>
          <div className="flex items-center space-x-3 rounded-lg border p-4 hover:bg-muted/50">
            <RadioGroupItem value="system" id="system" />
            <Label htmlFor="system" className="flex-1 cursor-pointer">
              System Default
            </Label>
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}
