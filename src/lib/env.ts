const env = {
  SERVER_ROOT: process.env.NEXT_PUBLIC_SERVER_ROOT ?? "",
  SOCKET_NAMESPACE: process.env.NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE ?? "",
  USER_ROUTE: process.env.NEXT_PUBLIC_USER_ROUTE ?? "",
  GROUP_ROUTE: process.env.NEXT_PUBLIC_GROUP_ROUTE ?? "",
  DUMMY_JSON: process.env.NEXT_PUBLIC_DUMMY_JSON ?? "",
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV ?? "",
  DEFAULT_USER: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_USER ?? "") ?? null,
  DEFAULT_MSG: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_MSG ?? "") ?? null,
  DEFAULT_ACTIVE_CHAT:
    JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_ACTIVE_CHAT ?? "") ?? null,
  JWT_AUTH_SECRET: process.env.JWT_AUTH_SECRET ?? "",
  REDIS_KEY_PREFIX: JSON.parse(
    process?.env?.REDIS_KEY_PREFIX ??
      '{"account_verfication":"account_verfication","reset_password":"reset_password"}'
  ),
};

export default env;
