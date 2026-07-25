import { customFetch, fetchProps } from "@/helpers/customFetch";
import { Response } from "@/types/common";

export async function googleAuth(body: any) {
  const params: { path: string; options: fetchProps } = {
    path: `user/auth/public/google`,
    options: {
      method: "POST",
      body: body,
    },
  };

  const response: Response = await customFetch(params);
  return response;
}

const defaultExport = {
  googleAuth,
};

export default defaultExport;
