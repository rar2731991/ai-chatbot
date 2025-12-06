import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageCircle, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

type OnboardingItem = {
  title: string;
  description: string;
  action: {
    href: string;
    label: string;
    external?: boolean;
  };
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const onboardingItems: OnboardingItem[] = [
  {
    title: "Send your first prompt",
    description:
      "Kick things off with a pre-filled message and watch the streaming response.",
    action: {
      href: "/?query=What%20are%20the%20advantages%20of%20using%20Next.js%3F",
      label: "Run sample chat",
    },
    icon: MessageCircle,
  },
  {
    title: "Connect your data",
    description:
      "Ground responses with your own knowledge base using the built-in guides.",
    action: {
      href: "https://chat-sdk.dev/docs/guides/knowledge-base",
      label: "Read knowledge guide",
      external: true,
    },
    icon: BookOpen,
  },
  {
    title: "Deploy in minutes",
    description:
      "Ship to Vercel, enable the AI Gateway, and monitor usage with observability tools.",
    action: {
      href: "https://chat-sdk.dev/docs/hosting/vercel",
      label: "Open deployment checklist",
      external: true,
    },
    icon: Rocket,
  },
];

export const Greeting = () => {
  return (
    <div
      className="mx-auto mt-4 flex size-full max-w-3xl flex-col justify-center gap-8 px-4 md:mt-16 md:px-8"
      data-testid="onboarding"
      key="overview"
    >
      <div className="flex flex-col gap-2">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="font-semibold text-xl md:text-2xl"
          exit={{ opacity: 0, y: 10 }}
          initial={{ opacity: 0, y: 10 }}
          transition={{ delay: 0.4 }}
        >
          Hello there!
        </motion.div>
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="text-xl text-zinc-500 md:text-2xl"
          exit={{ opacity: 0, y: 10 }}
          initial={{ opacity: 0, y: 10 }}
          transition={{ delay: 0.5 }}
        >
          How can I help you today?
        </motion.div>
      </div>

      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.6 }}
      >
        <div className="text-muted-foreground text-sm font-medium uppercase">
          Get started
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {onboardingItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                className="flex h-full flex-col justify-between border-border/70 bg-background/80 backdrop-blur"
                data-testid="onboarding-card"
                key={item.title}
              >
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Icon className="size-4" />
                    <span>{`Step ${index + 1}`}</span>
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "group justify-start gap-1 px-0 text-sm font-semibold text-primary"
                    )}
                    href={item.action.href}
                    rel={item.action.external ? "noreferrer" : undefined}
                    target={item.action.external ? "_blank" : undefined}
                  >
                    {item.action.label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
