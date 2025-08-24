import { io, Socket } from "socket.io-client";
import env from "@/lib/env";

//singleton design pattern
let chatSocketInstance: Socket | null = null;

export const getChatSocketInstance = () => {
  if (!chatSocketInstance) {
    console.log("creating new socket instance");
    const chatNamespace: string = env.server_root + env.socket_namespace;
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
