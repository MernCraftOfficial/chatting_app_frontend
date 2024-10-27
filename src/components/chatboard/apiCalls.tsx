import { Friend } from "@/custom-hooks/chatboard/useFriends";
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

  return [
    {
      _id: "1234",
      username: "Username",
      email: "string",
      profilePictureUrl: "string",
      status: "busy",
      lastSeen: "",
      language: "string",
      createdAt: "Date",
      updatedAt: "Date",
      isVerified: true,
    },
  ];
}
