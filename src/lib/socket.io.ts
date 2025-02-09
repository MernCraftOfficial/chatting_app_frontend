import { io, Socket } from "socket.io-client";
const serverRoot: string =
  process.env.NEXT_PUBLIC_SERVER_ROOT || "http://localhost:5000";

//singleton design pattern
let chatSocketInstance: Socket | null = null;

export const getChatSocketInstance = () => {
  if (!chatSocketInstance) {
    console.log("creating new socket instance");
    const chatNamespace =
      serverRoot + process.env.NEXT_PUBLIC_UCHAT_SOCKET_NAMESPACE;
    chatSocketInstance = io(chatNamespace, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ["websocket"],
    });
  }

  return chatSocketInstance;
};
