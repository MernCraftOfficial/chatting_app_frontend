import { toast } from "sonner";
import env from "@/lib/env";

type Methods = "POST" | "GET" | "PUT" | "PATCH" | "OPTIONS" | "HEAD" | "DELETE";

export interface fetchProps {
  method: Methods;
  headers?: any;
  body?: any;
  credentials?: string;
}

export async function customFetch({
  path,
  options,
}: {
  path: string;
  options: fetchProps;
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
  const url = env?.API_GATEWAY + (path ?? "");

  let errorMessage = null;

  console.log(url, options);
  //fetch
  try {
    const response = await fetch(url, { ...options, credentials: "include" });
    json_response = await response.json();

    if (!response.ok) {
      json_response.statusCode = response.status;
      errorMessage = "Something went wrong";
      if (typeof json_response?.data == "string") {
        errorMessage = json_response?.data;
      } else if (typeof json_response?.data == "object") {
        errorMessage = json_response?.data?.error;
      }

      toast("Api Error", {
        description: errorMessage,
      });
    }
  } catch (error: any) {
    toast("Fetch Error", {
      description: error.message,
    });
  } finally {
    if (errorMessage) {
      return { ...json_response, errorMessage };
    }

    return json_response;
  }
}
