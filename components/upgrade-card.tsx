"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function UpgradeCard() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  const handleContinueFree = () => {
    setIsVisible(false);
  };

  const handleUpgradePro = () => {
    // Navigate to upgrade page or open upgrade modal
    window.location.href = "/upgrade";
  };

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
      initial={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-background to-muted/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Upgrade to Pro Models</CardTitle>
          <CardDescription>
            You've reached the free tier limit. Continue with free models or
            upgrade to access more powerful AI models.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-3">
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>Access to advanced AI models</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>Unlimited messages</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>Priority support</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            onClick={handleContinueFree}
            variant="outline"
          >
            Continue with Free
          </Button>
          <Button
            className="w-full sm:w-auto"
            onClick={handleUpgradePro}
            variant="default"
          >
            Upgrade to Pro Models
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
