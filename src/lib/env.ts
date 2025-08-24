const env = {
  server_root: process.env.NEXT_PUBLIC_SERVER_ROOT ?? "",
  socket_namespace: process.env.NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE ?? "",
  user_route: process.env.NEXT_PUBLIC_USER_ROUTE ?? "",
  group_route: process.env.NEXT_PUBLIC_GROUP_ROUTE ?? "",
  dummy_server: process.env.NEXT_PUBLIC_DUMMY_JSON ?? "",
  app_env: process.env.NEXT_PUBLIC_APP_ENV ?? "",
  default_user: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_USER ?? "") ?? null,
  default_msg: JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_MSG ?? "") ?? null,
  default_active_chat:
    JSON.parse(process.env.NEXT_PUBLIC_DEFAULT_ACTIVE_CHAT ?? "") ?? null,
};

export default env;
