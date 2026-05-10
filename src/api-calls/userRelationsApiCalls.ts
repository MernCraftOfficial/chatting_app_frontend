import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";
import { RelationType, RequestStatus, Response } from "@/types/common";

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

export async function createFriendRequest(participantB: string) {
  const body = { participantB, relationType: "friend" };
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

export async function rejectRequest(participant: {
  participantId?: string;
  relationType?: RelationType;
}) {
  const params = {
    path: `${env.CHAT_ROUTE}/userRelations/block`,
    options: {
      method: "PATCH" as const,
      body: participant,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function acceptRequest(participant: {
  participantId?: string;
  relationType?: RelationType;
}) {
  const params = {
    path: `${env.CHAT_ROUTE}/userRelations/accept`,
    options: {
      method: "PATCH" as const,
      body: participant,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

const defaultExport = {
  getFriends,
  createFriendRequest,
  rejectRequest,
  acceptRequest,
};
export default defaultExport;
