import { io, Socket } from "socket.io-client";
import env from "@/lib/env";
import { toast } from "sonner";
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
      toast("Socket Connection", {
        description: "You are successfully connected!",
      });
    });

    socket.on("reconnect", () => {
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

  sendPrivateMessage(receiverId: string, content: any) {
    const timeStamp = new Date().toISOString();
    this.socket.emit(
      "privateMessage",
      {
        timeStamp: timeStamp,
        content: content,
        receiver: receiverId,
      },
      (ack: string) => {
        toast("Message Status", {
          description: ack,
        });
      },
    );
  }

  onPrivateMessageSent(callBack: Function) {
    this.socket.on("privateMessageSent", (message) => {
      callBack(message);
    });
  }

  onPrivateMessageReceived(callBack: Function, activeChatId: string) {
    this.socket.on("privateMessageReceived", (message) => {
      const receivedAt = new Date().toISOString();
      callBack({ ...message, receivedAt });
      this.socket.emit(
        "privateMessageReceived",
        {
          sender: message?.sender,
          receivedAt: receivedAt,
        },
        (ack: string) => {
          toast("Message Status", {
            description: ack,
          });
        },
      );

      if (message?.sender === activeChatId) {
        this.markMessageAsRead(activeChatId);
      }
    });
  }

  onMessageStatusChanged(callBack: Function) {
    this.socket.on("onMessageStatusChanged", (message) => {
      callBack(
        message?.receiver ?? null,
        message?.messageStatus ?? null,
        message?.receivedAt ?? new Date().toISOString(),
      );
    });

    return () => this.socket.off("privateMessage");
  }

  markMessageAsRead(sender: string) {
    this.socket.emit("markMessageAsRead", { sender });
  }

  friendRequestStatusChange(data: {
    userRelationId?: string;
    status: string;
    entityId: string;
  }) {
    this.socket.emit("friendRequestStatusChange", data, (ack: string) => {
      toast("Request Status", {
        description: ack,
      });
    });
  }

  onFriendRequestStatusChange(callBack: Function) {
    this.socket.on("onFriendRequestStatusChange", (data) => {
      callBack(data);
    });

    return () => this.socket.off("onFriendRequestStatusChange");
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
    this.socket.off("privateMessageSent", callback);
    this.socket.off("privateMessageReceived", callback);
  }
}

export const chatSocket = new ChatSocketManager();
