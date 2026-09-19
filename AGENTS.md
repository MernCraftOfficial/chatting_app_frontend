# Frontend — AGENTS.md

Scope
- Repository section: chatting-frontend/
- Purpose: guidance for agents and developers working on the Next.js frontend. This file documents project-specific conventions and links to the code that implements them. Keep it concise — detailed implementation guidance belongs in focused docs or service AGENTS.md files.

Quick summary
- Framework: Next.js 14 (App Router) with React 18 and TypeScript (project uses .tsx and has a tsconfig.json).
- Router: App Router (src/app). There is no src/pages directory.
- Server/API: Frontend does not host API routes — it proxies /api/* requests to the API Gateway using next.config.mjs rewrites. The Gateway is authoritative for protected routes.
- Real-time: Frontend connects directly to the Chat Service Socket.IO namespace (via CHAT_SOCKET_ROOT + SOCKET_NAMESPACE environment variables) using src/lib/socket.io.ts.

Key files & entry points
- package.json — scripts: dev (next dev), build (next build), start (next start), lint
- next.config.mjs — rewrites: /api/:path* -> process.env.API_GATEWAY + /api/:path*
- tsconfig.json — paths alias: @/* -> ./src/*
- src/app/ — App Router routes and layouts (root layout at src/app/layout.tsx)
- src/app/* pages — auth routes (signin, signup, etc.), uchat routes (chat UI)
- src/helpers/customFetch.ts — unified fetch wrapper; frontend calls fetch('/api/...') and relies on gateway rewrite
- src/lib/env.ts — runtime environment keys used by the app
- src/lib/socket.io.ts — chatSocket manager (initializes socket, connects with JWT cookie via COOKIE_KEYS, registers event handlers)
- src/components and src/app/uchat/components — UI components and contexts (QueryProvider, UserProvider, uchat contexts)

Styling & UI
- Tailwind CSS + Sass: tailwind + src/app/globals.css and src/styles/sass.scss
- UI libraries: Radix UI, lucide-react, sonner (toasts), emoji-picker-react, class-variance-authority

Authentication & cookies
- Auth flow uses JWT stored in an HttpOnly cookie; cookie key names are configured by env COOKIE_KEYS and must match backend Gateway and services.
- next.config.mjs rewrites client-side /api/* to the API Gateway; protected endpoints require a valid JWT cookie or Authorization header handled by the Gateway.
- Social login: Google OAuth script is injected in root layout (src/app/layout.tsx).

Sockets & realtime contract (important)
- Socket connects to: CHAT_SOCKET_ROOT + '/' + SOCKET_NAMESPACE (env keys in src/lib/env.ts)
- Namespace used by backend: `/uchat` (chat-service implements namespace `/uchat`); do not change namespace or per-user room key without coordinating backend and frontend.
- Token handling: chatSocket injects a JWT cookie key (env.COOKIE_KEYS.jwt_token) into the socket query before connecting. Do not log or leak tokens.
- Socket events the frontend listens to include: privateMessage, messageStatusChanged, friendConnect, friendDisconnect — check src/app/uchat/page.tsx and socket manager for handlers.

Example socket events and payloads (frontend expectations)
- privateMessage (when another user sends a private message)
  {
    "_id": "613a1f9b8f1b2c001234abcd",
    "sender": "611a1f9b8f1b2c001234abce",
    "receiver": "611a1f9b8f1b2c001234abcf",
    "content": "Hello!",
    "messageType": "text",
    "messageStatus": "sent",
    "createdAt": "2026-09-06T08:00:00.000Z",
    "receivedAt": "2026-09-06T08:00:05.000Z"
  }

- messageStatusChanged (update delivered/read status)
  {
    "receiver": "611a1f9b8f1b2c001234abcf",
    "messageStatus": "read",
    "receivedAt": "2026-09-06T08:01:00.000Z"
  }

- friendConnect / friendDisconnect
  {
    "_id": "611a1f9b8f1b2c001234abcf",
    "status": "active"
  }

Frontend developers should treat these payloads as illustrative and confirm the authoritative shapes in the backend controllers/sockets before making breaking changes.

API usage patterns
- API calls use customFetch which calls `/api/<path>`; next.config.mjs rewrites these to the API gateway. Do not hard-code backend host URLs in the frontend; use env keys instead.
- All API responses are expected to be JSON with a consistent Response shape — customFetch handles error toasts.

Environment variables used (frontend)
- NEXT_PUBLIC_CHAT_SOCKET_ROOT — base socket host
- NEXT_PUBLIC_API_GATEWAY — used indirectly via rewrites (next.config.mjs references API_GATEWAY at build time)
- NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE — socket namespace path fragment used in socket init
- NEXT_PUBLIC_COOKIE_KEYS — JSON string with cookie key names (jwt_token, crypto_token, otp_verified)
- NEXT_PUBLIC_GOOGLE_CLIENT_ID, NEXT_PUBLIC_GOOGLE_REDIRECT_URI
- NEXT_BYPASS_VERIFICATION (optional override)
- NEXT_FALLBACK_IMAGE and other UI fallbacks

Build, dev & lint commands
- npm run dev — start development server (next dev)
- npm run build — build for production (next build)
- npm run start — start server (next start)
- npm run lint — run ESLint (eslint-config-next present)

Testing & verification (manual)
- To test API integration:
  1. Start API Gateway + backend services.
  2. Start frontend: npm run dev from chatting-frontend/.
  3. Use the UI flows: signup, verify OTP (if not bypassed), signin, open UChat page to establish socket connection.
  4. Inspect network tab for socket connection and /api/* requests (which should be proxied to the Gateway).

Safety & guidance (must follow)
- Do not commit secrets (.env.local values) or print secret contents in logs.
- Do not change cookie key names (COOKIE_KEYS) without coordinating backend and gateway — they are a contract shared across services and the frontend.
- Do not change the Socket.IO namespace or per-user room keys without coordinated updates across frontend and chat-service.
- Avoid placing long-running or blocking logic in client components; prefer server components or API endpoints where appropriate.

Where to document changes
- If changing API shapes, update customFetch and any api-calls modules under src/api-calls/.
- If adding socket events, document the event name, payload shape, and expected ACK semantics in this AGENTS.md or a companion lightweight doc in src/docs/.

Next recommended actions for agents
- Keep this root AGENTS.md small; place feature-specific guidance in src/docs or a dedicated AGENTS subsection.
- If modifications to authentication or socket contract are necessary, coordinate changes with microservices/api-gateway/AGENTS.md and microservices/chat-service/AGENTS.md.

