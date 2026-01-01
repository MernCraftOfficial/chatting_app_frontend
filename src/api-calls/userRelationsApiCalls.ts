import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";
import { Response } from "@/types/common";

export async function getFriends() {
  const params = {
    path: `${env.CHAT_ROUTE}/userRelations?relationType=friend`,
    options: {
      method: "GET" as const,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function createFriend(entityId: string) {
  const body = { entityId, relationType: "friend" };
  const params = {
    path: `${env.CHAT_ROUTE}/userRelations`,
    options: {
      method: "POST" as const,
      body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

const defaultExport = { getFriends, createFriend };
export default defaultExport;
