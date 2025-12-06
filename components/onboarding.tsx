import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CpuIcon,
  RocketIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const onboardingSteps = [
  {
    title: "Explore chat capabilities",
    description:
      "Try out the built-in prompts, switch between models, and see how attachments and artifacts fit into the workflow.",
    icon: CpuIcon,
  },
  {
    title: "Connect your data",
    description:
      "Wire up storage, bring in context with tools, or extend the UI with custom components to match your use case.",
    icon: BookOpenIcon,
  },
  {
    title: "Deploy in minutes",
    description:
      "Use the Vercel AI SDK defaults or swap providers, then ship to production instantly with production-ready settings.",
    icon: RocketIcon,
  },
];

const resources = [
  {
    label: "Follow the quickstart guide",
    href: "https://chat-sdk.dev",
  },
  {
    label: "View deployment docs",
    href: "https://vercel.com/docs/ai",
  },
];

export function Onboarding() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 md:px-8">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.65 }}
      >
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Get started
        </p>
        <h2 className="text-xl font-semibold md:text-2xl">
          Build your first AI chat experience in three steps.
        </h2>
      </motion.div>

      <div className="grid gap-3 md:grid-cols-3">
        {onboardingSteps.map((step, index) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            initial={{ opacity: 0, y: 10 }}
            key={step.title}
            transition={{ delay: 0.75 + index * 0.05 }}
          >
            <Card className="h-full border-border/60">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-4 md:p-5">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="size-4" />
                </span>
                <div className="flex flex-col gap-1">
                  <Badge className="w-fit" variant="outline">
                    Step {index + 1}
                  </Badge>
                  <CardTitle className="text-base font-semibold leading-tight">
                    {step.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm text-muted-foreground md:p-5 md:pt-1.5">
                {step.description}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground"
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.95 }}
      >
        {resources.map((resource) => (
          <Link
            className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            href={resource.href}
            key={resource.label}
            target="_blank"
            rel="noreferrer"
          >
            {resource.label}
            <ArrowUpRightIcon className="size-3.5" />
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
