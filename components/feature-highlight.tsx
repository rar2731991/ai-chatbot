"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface FeatureHighlightProps {
  icon: LucideIcon;
  title: string;
  description: string | ReactNode;
}

export function FeatureHighlight({
  icon: Icon,
  title,
  description,
}: FeatureHighlightProps) {
  return (
    <div className="flex items-start gap-4 rounded-lg border p-4 transition-all hover:border-blue-600 hover:bg-accent">
      <div className="rounded-full bg-blue-100 p-3 text-blue-600">
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1">
        <h3 className="mb-1 font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
