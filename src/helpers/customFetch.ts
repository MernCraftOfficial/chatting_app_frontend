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
  const url = process.env.NEXT_PUBLIC_SERVER_ROOT + (path ?? "");

  //fetch
  try {
    result = await fetch(url, options);
    result = await result.json();
  } catch (error) {
    result = null;
    console.error(error);
  } finally {
    return result;
  }
}
