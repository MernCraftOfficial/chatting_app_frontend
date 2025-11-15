import { toast } from "sonner";
import env from "@/lib/env";

type Methods = "POST" | "GET" | "PUT" | "PATCH" | "OPTIONS" | "HEAD" | "DELETE";

export interface fetchProps {
  method: Methods;
  headers?: any;
  body?: any;
  credentials?: string;
}

type Type = 0 | 1;

export async function customFetch({
  path,
  options,
  type = 0,
}: {
  path: string;
  options: fetchProps;
  type?: Type;
}) {
  //validate headers
  if (!options.headers) {
    options.headers = { "Content-Type": "application/json" };
  }

  // validate body
  if (!options.body) {
    delete options.body;
  } else if (typeof options.body === "object") {
    options.body = JSON.stringify(options.body);
  }

  //validate url
  let json_response = null;
  const url = domain[type] + (path ?? "");

  let errorMessage = null;
  //fetch
  try {
    const response = await fetch(url, { ...options, credentials: "include" });
    json_response = await response.json();
    if (response.status !== 200) {
      errorMessage = "Something went wrong";
      if (typeof json_response?.data == "string") {
        errorMessage = json_response?.data;
      }
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    toast("API Error", {
      description: error.message,
    });
  } finally {
    console.log(json_response);
    if (errorMessage) {
      return { ...json_response, errorMessage };
    }

    return json_response;
  }
}

const domain = {
  0: env.AUTH_MICROSERVICE_ROOT,
  1: env.CHAT_MICROSERVICE_ROOT,
};
