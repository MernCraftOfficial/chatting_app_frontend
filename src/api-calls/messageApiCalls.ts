import { Message, MessageStatus } from "@/app/uchat/contexts/messagesContext";
import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";
import { Response } from "@/types/common";

export async function getMessagesByReceiverId(receiver: string) {
  const params = {
    path: `${env.CHAT_ROUTE}/messages/${receiver}`,
    options: {
      method: "GET" as const,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function createMessageForReceiver(message: Partial<Message>) {
  const params = {
    path: `${env.CHAT_ROUTE}/message/${message?.receiver}`,
    options: {
      method: "POST" as const,
      body: message,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function markMessagesDelivered(
  checkCountBeforeMarkingDelivered = false,
) {
  const params = {
    path: `${env.CHAT_ROUTE}/messages/received`,
    options: {
      method: "PATCH" as const,
      body: { receivedAt: new Date().toISOString() },
    },
  };

  if (checkCountBeforeMarkingDelivered) {
    const countResponse = await getUndeliveredMessageCount("sent");
    if (countResponse?.success && countResponse?.data?.messageCount !== false) {
      checkCountBeforeMarkingDelivered = false;
    }
  }

  if (checkCountBeforeMarkingDelivered == false) {
    const response: Response = await customFetch(params);
    return response;
  }
}

export async function markMessagesRead(sender: string) {
  const params = {
    path: `${env.CHAT_ROUTE}/messages/read`,
    options: {
      method: "PATCH" as const,
      body: { sender },
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function getUndeliveredMessageCount(messageStatus: MessageStatus) {
  const params = {
    path: `${env.CHAT_ROUTE}/messages/${messageStatus}/count`,
    options: {
      method: "GET" as const,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

const defaultExport = {
  getMessagesByReceiverId,
  createMessageForReceiver,
  markMessagesDelivered,
  markMessagesRead,
};
export default defaultExport;
