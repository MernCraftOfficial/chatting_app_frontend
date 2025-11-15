import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";
import { Response } from "@/types/common";

export async function getMessagesByReceiverId(receiver: string) {
  const params = {
    path: `${env.CHAT_ROUTE}/messages/${receiver}`,
    options: {
      method: "GET" as const,
    },
    type: 1 as const,
  };

  const response: Response = await customFetch(params);
  return response;
}

export default { getMessagesByReceiverId };
