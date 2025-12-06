"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { SubmitButton } from "@/components/submit-button";
import { toast } from "@/components/toast";
import {
  type CompleteOnboardingState,
  completeOnboardingAction,
} from "./actions";

const initialState: CompleteOnboardingState = {
  status: "idle",
};

export function CompleteOnboardingForm() {
  const router = useRouter();
  const { update } = useSession();

  const [state, formAction] = useActionState(
    completeOnboardingAction,
    initialState
  );

  useEffect(() => {
    if (state.status === "success") {
      const updateSession = async () => {
        await update({ user: { hasCompletedOnboarding: true } });
        router.replace("/");
      };

      void updateSession();
    } else if (state.status === "error") {
      toast({
        type: "error",
        description: "Something went wrong finishing onboarding.",
      });
    }
  }, [state.status, update, router]);

  return (
    <form action={formAction} className="w-full">
      <SubmitButton isSuccessful={state.status === "success"}>
        Start chatting
      </SubmitButton>
    </form>
  );
}
