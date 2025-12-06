import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Chat } from "@/components/chat";
import { DataStreamHandler } from "@/components/data-stream-handler";
import { OnboardingWrapper } from "@/components/onboarding-wrapper";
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

  // Check if user needs onboarding (skip for guest users)
  const isGuest = session.user.type === "guest";
  let showOnboarding = false;

  if (!isGuest) {
    const user = await getUserById(session.user.id);
    showOnboarding = user ? !user.hasCompletedOnboarding : false;
  }

  if (!modelIdFromCookie) {
    return (
      <>
        <OnboardingWrapper
          showOnboarding={showOnboarding}
          userId={session.user.id}
        >
          <Chat
            autoResume={false}
            id={id}
            initialChatModel={DEFAULT_CHAT_MODEL}
            initialMessages={[]}
            initialVisibilityType="private"
            isReadonly={false}
            key={id}
          />
        </OnboardingWrapper>
        <DataStreamHandler />
      </>
    );
  }

  return (
    <>
      <OnboardingWrapper
        showOnboarding={showOnboarding}
        userId={session.user.id}
      >
        <Chat
          autoResume={false}
          id={id}
          initialChatModel={modelIdFromCookie.value}
          initialMessages={[]}
          initialVisibilityType="private"
          isReadonly={false}
          key={id}
        />
      </OnboardingWrapper>
      <DataStreamHandler />
    </>
  );
}
