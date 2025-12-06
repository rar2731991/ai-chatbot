"use server";

import { generateText, type UIMessage } from "ai";
import { cookies } from "next/headers";
import type { VisibilityType } from "@/components/visibility-selector";
import { myProvider } from "@/lib/ai/providers";
import {
  deleteMessagesByChatIdAfterTimestamp,
  getMessageById,
  getUserById,
  updateChatVisiblityById,
  updateUserOnboarding,
} from "@/lib/db/queries";
import { auth } from "../(auth)/auth";

export async function saveChatModelAsCookie(model: string) {
  const cookieStore = await cookies();
  cookieStore.set("chat-model", model);
}

export async function generateTitleFromUserMessage({
  message,
}: {
  message: UIMessage;
}) {
  const { text: title } = await generateText({
    model: myProvider.languageModel("title-model"),
    system: `\n
    - you will generate a short title based on the first message a user begins a conversation with
    - ensure it is not more than 80 characters long
    - the title should be a summary of the user's message
    - do not use quotes or colons`,
    prompt: JSON.stringify(message),
  });

  return title;
}

export async function deleteTrailingMessages({ id }: { id: string }) {
  const [message] = await getMessageById({ id });

  await deleteMessagesByChatIdAfterTimestamp({
    chatId: message.chatId,
    timestamp: message.createdAt,
  });
}

export async function updateChatVisibility({
  chatId,
  visibility,
}: {
  chatId: string;
  visibility: VisibilityType;
}) {
  await updateChatVisiblityById({ chatId, visibility });
}

export async function completeOnboarding() {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    await updateUserOnboarding({
      userId: session.user.id,
      hasCompleted: true,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to complete onboarding:", error);
    return { success: false, error: "Failed to update onboarding status" };
  }
}

export async function checkOnboardingStatus() {
  const session = await auth();

  if (!session?.user?.id) {
    return { hasCompleted: false, isGuest: true };
  }

  try {
    const user = await getUserById({ id: session.user.id });

    if (!user) {
      return { hasCompleted: false, isGuest: false };
    }

    return {
      hasCompleted: user.hasCompletedOnboarding ?? false,
      isGuest: user.email?.startsWith("guest-") ?? false,
    };
  } catch (error) {
    console.error("Failed to check onboarding status:", error);
    return { hasCompleted: false, isGuest: false };
  }
}
