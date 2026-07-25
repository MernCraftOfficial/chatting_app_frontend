import { customFetch, fetchProps } from "@/helpers/customFetch";
import env from "@/lib/env";
import { Response } from "@/types/common";
import { toast } from "sonner";

export async function getUserBySearchValue(query: string) {
  const params: { path: string; options: fetchProps } = {
    path: `user?${query}`,
    options: {
      method: "GET",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function getUserById(id: string) {
  const params: { path: string; options: fetchProps } = {
    path: `user/${id}`,
    options: {
      method: "GET",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function getFriendsDataByIds(ids: string[]) {
  const params: { path: string; options: fetchProps } = {
    path: `user/usersData?ids=${ids.join(",")}`,
    options: {
      method: "GET",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function getGroupBySearchValue(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: "group/",
    options: {
      method: "GET",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userSignup(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/signup`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userSignin(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/signin`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userForgotPassword(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/forgot-password`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userOtpVerification(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/verify-otp`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userAccountVerification(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/verify-account`,
    options: {
      method: "PATCH",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userResendOtp(query: string) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/resend-otp?${query}`,
    options: {
      method: "GET",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userResetPassword(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/public/reset-password`,
    options: {
      method: "PATCH",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userSignout() {
  const params: { path: string; options: fetchProps } = {
    path: `user/signout`,
    options: {
      method: "POST",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

export async function userGetMe() {
  const params: { path: string; options: fetchProps } = {
    path: `user/me`,
    options: {
      method: "GET",
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

const defaultExport = {
  getUserBySearchValue,
  getUserById,
  getGroupBySearchValue,
  userSignup,
  userSignin,
  userForgotPassword,
  userOtpVerification,
  userResetPassword,
  userSignout,
  userGetMe,
};
export default defaultExport;
