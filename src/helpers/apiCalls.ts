import { Friend } from "@/custom-hooks/chatboard/useFriends";
import { Group } from "@/custom-hooks/chatboard/useGroups";
import { User } from "@/custom-hooks/useUser";
import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";

export async function getUserBySearchValue(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: env.user_route,
    options: {
      method: "GET",
      body: body,
    },
  };

  const response: Friend[] = await customFetch(params);

  return response;
}

export async function getGroupBySearchValue(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: env.group_route,
    options: {
      method: "GET",
      body: body,
    },
  };

  const response: Group[] = await customFetch(params);

  return response;
}

export async function userSignup(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `${env.user_route}/signup`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: User = await customFetch(params);
  console.log(response);
  return response;
}
