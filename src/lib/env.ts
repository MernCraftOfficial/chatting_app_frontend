const env = {
  CHAT_SOCKET_ROOT: process.env.NEXT_PUBLIC_CHAT_SOCKET_ROOT ?? "",
  API_GATEWAY: process.env.NEXT_PUBLIC_API_GATEWAY ?? "",
  SOCKET_NAMESPACE: process.env.NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE ?? "",
  USER_ROUTE: process.env.NEXT_PUBLIC_USER_ROUTE ?? "",
  CHAT_ROUTE: process.env.NEXT_PUBLIC_CHAT_ROUTE ?? "",
  GROUP_ROUTE: process.env.NEXT_PUBLIC_GROUP_ROUTE ?? "",
  DUMMY_JSON: process.env.NEXT_PUBLIC_DUMMY_JSON ?? "",
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV ?? "",
  DEFAULT_USER: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_USER ?? "") ?? null,
  DEFAULT_MSG: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_MSG ?? "") ?? null,
  DEFAULT_ACTIVE_CHAT:
    JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_ACTIVE_CHAT ?? "") ?? null,
  FALLBACK_IMAGE: process.env.NEXT_FALLBACK_IMAGE ?? "",
};

export default env;
