import { exit } from "process";
import { toast } from "sonner";
import env from "@/lib/env";

type Methods = "POST" | "GET" | "PUT" | "PATCH" | "OPTIONS" | "HEAD" | "DELETE";

export interface fetchProps {
  method: Methods;
  headers?: any;
  body?: any;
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
  let result = null;
  const url = env.server_root + (path ?? "");

  //fetch
  try {
    result = await fetch(url, options);
    result = await result.json();
  } catch (error: any) {
    toast("API Error", {
      description: error.message,
    });
    exit;
  }

  return result;
}
