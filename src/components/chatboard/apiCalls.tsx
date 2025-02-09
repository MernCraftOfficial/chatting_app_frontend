import { Friend } from "@/custom-hooks/chatboard/useFriends";
import { Group } from "@/custom-hooks/chatboard/useGroups";
import { customFetch, fetchProps } from "@/helpers/customFetch";

//user
export async function getUser(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: process.env.NEXT_PUBLIC_USER_ROUTE ?? "/user",
    options: {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body,
    },
  };

  const response: Friend[] = await customFetch(params);

  return response;
}

export async function getGroupBySearchValue(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: process.env.NEXT_PUBLIC_GROUP_ROUTE ?? "/group",
    options: {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body,
    },
  };

  const response: Group[] = await customFetch(params);

  return response;
}
