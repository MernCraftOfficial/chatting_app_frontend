import { io, Socket } from "socket.io-client";
const serverRoot =
  process.env.NEXT_PUBLIC_SERVER_ROOT || "http://localhost:3002";

//singleton design pattern
let socketInstance: Socket | null = null;

export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io(serverRoot, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 999,
      transports: ["websocket"],
    });
  }

  return socketInstance;
};
