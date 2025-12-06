import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ONBOARDING_COOKIE, ONBOARDING_COOKIE_MAX_AGE } from "@/lib/constants";

import { auth } from "../(auth)/auth";

const onboardingSteps = [
  {
    title: "Set your goals",
    description:
      "Tell the assistant what you are working on so suggestions stay focused.",
  },
  {
    title: "Explore the workspace",
    description:
      "Create drafts, code, images, or spreadsheets all from a single chat.",
  },
  {
    title: "Tune the experience",
    description:
      "Switch between fast or reasoning models and choose who can view each chat.",
  },
];

async function completeOnboarding() {
  "use server";

  const cookieStore = await cookies();
  cookieStore.set({
    name: ONBOARDING_COOKIE,
    value: "true",
    maxAge: ONBOARDING_COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
  });

  redirect("/");
}

export default async function Page() {
  const [session, cookieStore] = await Promise.all([auth(), cookies()]);

  if (!session) {
    redirect("/api/auth/guest");
  }

  if (session.user?.type === "guest") {
    redirect("/");
  }

  const hasCompletedOnboarding =
    cookieStore.get(ONBOARDING_COOKIE)?.value === "true";

  if (hasCompletedOnboarding) {
    redirect("/");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-10 px-6 py-16">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-primary font-medium uppercase tracking-widest">
            Welcome aboard
          </p>
          <h1 className="text-balance font-semibold text-3xl md:text-4xl">
            Let&apos;s get your workspace ready
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Follow these quick tips to make the most out of Chatbot before you
            dive in.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {onboardingSteps.map((step) => (
            <div
              className="border-border rounded-2xl border bg-card p-6 text-left shadow-sm"
              key={step.title}
            >
              <h2 className="font-semibold text-lg">{step.title}</h2>
              <p className="text-muted-foreground mt-2 text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center gap-4">
          <form action={completeOnboarding}>
            <Button data-testid="finish-onboarding" size="lg" type="submit">
              Start chatting
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </form>
          <Link
            className="text-muted-foreground hover:text-foreground text-sm underline underline-offset-4"
            href="https://chat-sdk.dev/docs"
            rel="noreferrer"
            target="_blank"
          >
            Browse the documentation
          </Link>
        </div>
      </div>
    </div>
  );
}
