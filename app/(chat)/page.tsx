import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Chat } from "@/components/chat";
import { DataStreamHandler } from "@/components/data-stream-handler";
import { OnboardingWrapper } from "@/components/onboarding/onboarding-wrapper";
import { DEFAULT_CHAT_MODEL } from "@/lib/ai/models";
import { getUserById } from "@/lib/db/queries";
import { generateUUID } from "@/lib/utils";
import { auth } from "../(auth)/auth";

export default async function Page() {
  const session = await auth();

  if (!session) {
    redirect("/api/auth/guest");
  }

  const id = generateUUID();

  const cookieStore = await cookies();
  const modelIdFromCookie = cookieStore.get("chat-model");

  let shouldShowOnboarding = false;

  if (session.user?.id) {
    const user = await getUserById({ id: session.user.id });
    shouldShowOnboarding = !user?.hasCompletedOnboarding;
  }

  if (!modelIdFromCookie) {
    return (
      <>
        <Chat
          autoResume={false}
          id={id}
          initialChatModel={DEFAULT_CHAT_MODEL}
          initialMessages={[]}
          initialVisibilityType="private"
          isReadonly={false}
          key={id}
        />
        <DataStreamHandler />
        <OnboardingWrapper shouldShow={shouldShowOnboarding} />
      </>
    );
  }

  return (
    <>
      <Chat
        autoResume={false}
        id={id}
        initialChatModel={modelIdFromCookie.value}
        initialMessages={[]}
        initialVisibilityType="private"
        isReadonly={false}
        key={id}
      />
      <DataStreamHandler />
      <OnboardingWrapper shouldShow={shouldShowOnboarding} />
    </>
  );
}
