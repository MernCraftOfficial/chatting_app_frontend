# Chatting Frontend - Codebase Understanding & Plan

## Overview
This is a Next.js 14.2.5 chat application called "UCHAT" with real-time messaging via Socket.IO.

## Architecture

### Tech Stack
- **Framework**: Next.js 14.2.5 (App Router)
- **Styling**: Tailwind CSS with `tailwindcss-animate`
- **State Management**: React Context + custom hooks
- **Real-time**: Socket.IO client
- **UI Components**: Radix UI primitives + custom components
- **HTTP Client**: Custom `customFetch` wrapper

### Directory Structure
```
src/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   ├── uchat/               # Main chat routes
│   │   ├── layout.tsx       # Chat layout with context providers
│   │   ├── page.tsx         # Main chat page
│   │   ├── components/      # Chat UI components
│   │   └── contexts/        # Context providers
│   └── auth/                # Authentication routes
├── components/              # Reusable UI components
├── contexts/                # Global React contexts
├── api-calls/               # API service layer
├── lib/                     # Utilities (env, socket, utils)
└── types/                   # TypeScript types
```

### Key Contexts
1. **UserContext** - Current authenticated user state
2. **ActiveChatContext** - Currently selected chat
3. **FriendsContext** - Friends list management
4. **MessagesContext** - Messages per chat
5. **GroupsContext** - Group chats
6. **SearchContext** - Search functionality
7. **QueryContext** - API query wrapper with loading states

### Socket.IO Integration
- Located in `src/lib/socket.io.ts`
- Handles: private messages, message status, friend connect/disconnect, friend requests
- Auto-reconnect with 5 attempts max

### API Layer
- Base API calls in `src/api-calls/`
- `userApiCalls.ts` - User auth and profile
- `messageApiCalls.ts` - Message operations
- `userRelationsApiCalls.ts` - Friend requests/blocks

### Authentication Flow
1. JWT stored in cookies
2. Middleware validates JWT in production
3. User context fetches current user via `/me` endpoint
4. Routes protected: `/uchat/*`, `/dashboard/*`

### Key Features
- Real-time messaging with Socket.IO
- Friend system (requests, accept/reject, block)
- Groups support
- File attachments (images, videos, audio, documents)
- Message status (pending, sent, received, read)
- Emoji picker, OTP verification, password reset

### Environment Variables
- `NEXT_PUBLIC_CHAT_SOCKET_ROOT` - Socket server URL
- `NEXT_PUBLIC_API_GATEWAY` - Backend API URL
- `NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE` - Socket namespace
- `NEXT_PUBLIC_USER_ROUTE`, `CHAT_ROUTE`, `GROUP_ROUTE` - API endpoints
- `NEXT_PUBLIC_COOKIE_KEYS` - JSON object with jwt_token, crypto_token, otp_verified
- `NEXT_PUBLIC_APP_ENV` - Environment (prod/dev)

## Potential Next Steps
1. Review context dependencies and potential performance optimizations
2. Add proper error boundaries
3. Implement proper loading states
4. Add unit/integration tests
5. Review security best practices for JWT handling