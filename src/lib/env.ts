const env = {
  CHAT_SOCKET_ROOT: process.env.NEXT_PUBLIC_CHAT_SOCKET_ROOT ?? "",
  API_GATEWAY: process.env.NEXT_PUBLIC_API_GATEWAY ?? "",
  SOCKET_NAMESPACE: process.env.NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE ?? "",
  DUMMY_JSON: process.env.NEXT_PUBLIC_DUMMY_JSON ?? "",
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV ?? "",
  FALLBACK_IMAGE: process.env.NEXT_FALLBACK_IMAGE ?? "",
  COOKIE_KEYS: JSON.parse(process.env.NEXT_PUBLIC_COOKIE_KEYS ?? ""),
  BYPASS_VERIFICATION: process.env.NEXT_BYPASS_VERIFICATION,
  GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "",
  GOOGLE_ALLOWED_DOMAINS:
    process.env.GOOGLE_ALLOWED_DOMAINS?.split(",").map((d) => d.trim()) ?? [],
  GOOGLE_REDIRECT_URI: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI ?? "",
};

export default env;
