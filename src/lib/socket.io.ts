import { io, Socket } from "socket.io-client";
import env from "@/lib/env";
import { toast } from "sonner";
import messageApi from "@/api-calls/messageApiCalls";
class ChatSocketManager {
  socket!: Socket;

  constructor() {}

  init() {
    if (this.socket) return this.socket; // already initialized

    const chatNamespace: string = `${env.CHAT_SOCKET_ROOT}/${env.SOCKET_NAMESPACE}`;

    this.socket = io(chatNamespace, {
      autoConnect: false,
      transports: ["websocket"],
      withCredentials: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    return this.socket;
  }

  connect(token: string) {
    const socket = this.init();
    if (socket?.connected) return;

    // inject auth BEFORE connect
    this.socket.io.opts.query = {
      [env.COOKIE_KEYS.jwt_token]: `Bearer ${token}`,
    };

    socket.connect();

    socket.on("connect", () => {
      messageApi.markMessagesDelivered(true);
      toast("Socket Connection", {
        description: "You are successfully connected!",
      });
    });

    socket.on("reconnect", () => {
      messageApi.markMessagesDelivered(true);
      toast("Socket Connection", {
        description: "You are successfully re-connected!",
      });
    });

    socket.on("reconnect_attempt", (attempt) => {
      toast("Socket Connection", {
        description: "Reconnecting to the socket!",
      });
    });

    socket.on("connect_error", (err) => {
      toast("Socket Connection Error", {
        description: err.message,
      });
    });
  }

  onFriendDisconnect(callback: (data: any) => void) {
    this.socket.on("friendDisconnect", callback);
    return () => this.socket.off("friendDisconnect");
  }

  onFriendConnect(callback: (data: any) => void) {
    this.socket.on("friendConnect", callback);
    return () => this.socket.off("friendConnect");
  }

  onPrivateMessage(callBack: Function, activeChatId: string) {
    this.socket.on("privateMessage", (message) => {
      console.log("Private message ", message);
      const receivedAt = new Date().toISOString();
      callBack({ ...message, receivedAt });
    });
  }

  onMessageStatusChanged(callBack: Function) {
    this.socket.on("messageStatusChanged", (message) => {
      callBack(
        message?.receiver ?? null,
        message?.messageStatus ?? null,
        message?.receivedAt ?? new Date().toISOString(),
      );
    });

    return () => this.socket.off("messageStatusChanged");
  }

  onFriendRequest(callBack: Function) {
    this.socket.on("friendRequest", (data) => {
      console.log(data);
      callBack(data);
    });

    return () => this.socket.off("friendRequest");
  }

  // Optional helpers
  disconnect() {
    if (!this.socket) return;
    this.socket.off("connect");
    this.socket.off("reconnect");
    this.socket.disconnect();
  }

  offPrivateChat(callback?: (data: any) => void) {
    this.socket.off("privateMessage", callback);
  }
}

export const chatSocket = new ChatSocketManager();
