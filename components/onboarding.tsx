"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  FileText,
  MessagesSquare,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import { Weather } from "@/components/weather";
import { cn } from "@/lib/utils";
import { Greeting } from "./greeting";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Separator } from "./ui/separator";

type Feature = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: ReactNode;
};

const features: Feature[] = [
  {
    id: "artifacts",
    title: "Ship persistent artifacts",
    description:
      "Generate code, text, sheets, and images the assistant can refine over time.",
    bullets: [
      "Review AI output in rich editors",
      "Iterate without losing prior context",
      "Share artifacts directly with teammates",
    ],
    icon: <Workflow className="size-3.5" />,
  },
  {
    id: "documents",
    title: "Collaborate on documents",
    description:
      "Let the assistant request edits, highlight suggestions, and keep feedback in sync.",
    bullets: [
      "Inline suggestions with clear diffs",
      "Track status from open to resolved",
      "Persist history in Postgres by default",
    ],
    icon: <FileText className="size-3.5" />,
  },
  {
    id: "tools",
    title: "Call production-ready tools",
    description:
      "Stream results from any HTTP endpoint or custom runtime alongside model output.",
    bullets: [
      "Register tools in seconds with the AI SDK",
      "Return structured data and artifacts together",
      "Capture usage and feedback out of the box",
    ],
    icon: <Bot className="size-3.5" />,
  },
];

const resources = [
  {
    id: "docs",
    label: "Read the docs",
    href: "https://chat-sdk.dev/docs",
    variant: "default" as const,
  },
  {
    id: "templates",
    label: "Explore templates",
    href: "https://chat-sdk.dev/templates",
    variant: "outline" as const,
  },
];

export function Onboarding() {
  return (
    <div
      className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-2 py-6 md:px-4 md:py-10"
      data-testid="onboarding"
    >
      <Greeting />

      <Card className="border border-border/70 bg-gradient-to-br from-background via-background to-muted">
        <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <Badge
              className="w-fit gap-2 rounded-full px-3 py-1 text-[11px] uppercase"
              data-testid="onboarding-badge"
              variant="outline"
            >
              <Sparkles className="size-3.5" />
              Start here
            </Badge>
            <CardTitle className="font-semibold text-2xl md:text-3xl">
              Build your next AI product faster
            </CardTitle>
            <CardDescription className="max-w-xl text-sm md:text-base">
              Chat SDK bundles UI, data, and tool orchestration so you can ship
              powerful AI assistants with production defaults on day one.
            </CardDescription>
          </div>
          <div
            className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row"
            data-testid="onboarding-resources"
          >
            {resources.map((resource) => (
              <Button
                asChild
                className="justify-between gap-2"
                key={resource.id}
                variant={resource.variant}
              >
                <Link href={resource.href} rel="noreferrer" target="_blank">
                  {resource.label}
                  <ArrowUpRight className="size-3" />
                </Link>
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {features.map((feature) => (
            <div
              className="flex flex-col gap-3 rounded-2xl border border-border/70 bg-background/80 p-4"
              data-testid={`onboarding-card-${feature.id}`}
              key={feature.id}
            >
              <div className="flex items-center gap-2 font-medium text-sm">
                <span className="rounded-full border border-border bg-background p-2 text-muted-foreground">
                  {feature.icon}
                </span>
                {feature.title}
              </div>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
              <Separator className="bg-border/80" />
              <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
          <div
            className={cn(
              "flex flex-col gap-3 rounded-2xl border border-border/70 bg-background/80 p-4",
              "md:col-span-2"
            )}
            data-testid="onboarding-weather"
          >
            <div className="flex items-center gap-2 font-medium text-sm">
              <span className="rounded-full border border-border bg-background p-2 text-muted-foreground">
                <MessagesSquare className="size-3.5" />
              </span>
              Try a tool-powered response
            </div>
            <p className="text-sm text-muted-foreground">
              Ask “What&apos;s the weather in San Francisco?” to see Chat SDK
              call the weather tool and stream structured data alongside the
              assistant reply.
            </p>
            <Separator className="bg-border/80" />
            <div className="flex justify-center md:justify-start">
              <Weather />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
