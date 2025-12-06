import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/app/(auth)/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CompleteOnboardingForm } from "./complete-onboarding-form";

const onboardingSteps = [
  {
    title: "Configure credentials",
    description:
      "Add your Auth.js secret and database connection string to keep user data secure.",
    href: "https://chat-sdk.dev/docs/setup",
    linkLabel: "Setup guide",
  },
  {
    title: "Connect an AI provider",
    description:
      "Choose a model via the Vercel AI Gateway or connect another provider with the AI SDK.",
    href: "https://chat-sdk.dev/docs/customization/models-and-providers",
    linkLabel: "Model docs",
  },
  {
    title: "Customize the experience",
    description:
      "Add your brand, tweak the UI, and ship new workflows powered by generative UI.",
    href: "https://chat-sdk.dev/docs/customization/theming",
    linkLabel: "Customization",
  },
] as const;

export default async function OnboardingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.type === "guest" || session.user.hasCompletedOnboarding) {
    redirect("/");
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-4xl space-y-10">
        <div className="space-y-3 text-center">
          <h1 className="text-balance text-3xl font-semibold">
            Welcome to Chatbot
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground">
            You&apos;re almost ready to start building. Review the quick
            checklist below, then jump into your first conversation.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {onboardingSteps.map((step) => (
            <Card className="flex flex-col" key={step.title}>
              <CardHeader className="space-y-2">
                <CardTitle className="text-lg font-semibold">
                  {step.title}
                </CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter>
                <Link
                  className="text-sm font-medium text-primary hover:underline"
                  href={step.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {step.linkLabel}
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-sm space-y-4">
          <CompleteOnboardingForm />
          <p className="text-center text-xs text-muted-foreground">
            You can revisit this checklist anytime from the docs at
            {" "}
            <Link className="underline" href="https://chat-sdk.dev" target="_blank">
              chat-sdk.dev
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
