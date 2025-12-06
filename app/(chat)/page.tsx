import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Chat } from "@/components/chat";
import { DataStreamHandler } from "@/components/data-stream-handler";
import { OnboardingWrapper } from "@/components/onboarding-wrapper";
import { DEFAULT_CHAT_MODEL } from "@/lib/ai/models";
import { generateUUID } from "@/lib/utils";
import { getUserById } from "@/lib/db/queries";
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

  const chatModel = modelIdFromCookie?.value || DEFAULT_CHAT_MODEL;

  return (
    <>
      <Chat
        autoResume={false}
        id={id}
        initialChatModel={chatModel}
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
