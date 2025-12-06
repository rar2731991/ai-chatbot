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
  const user = isGuest ? null : await getUserById(session.user.id);
  const showOnboarding = !isGuest && user && !user.hasCompletedOnboarding;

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
        {showOnboarding && <OnboardingWrapper userId={session.user.id} />}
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
      {showOnboarding && <OnboardingWrapper userId={session.user.id} />}
    </>
  );
}
