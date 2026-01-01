import { io, Socket } from "socket.io-client";
import env from "@/lib/env";
import { toast } from "sonner";
import { MessageStatus } from "@/app/uchat/contexts/messagesContext";

//singleton design pattern
// let chatSocketInstance: Socket | null = null;

// export const getChatSocketInstance = () => {
//   if (!chatSocketInstance) {
//     console.log("creating new socket instance");
//     const chatNamespace: string =
//       env.CHAT_MICROSERVICE_ROOT + env.SOCKET_NAMESPACE;

//     console.log(chatNamespace);
//     chatSocketInstance = io(chatNamespace, {
//       autoConnect: false,
//       reconnection: true,
//       reconnectionDelay: 1000,
//       reconnectionDelayMax: 5000,
//       reconnectionAttempts: 5,
//       transports: ["websocket"],
//     });
//   }

//   return chatSocketInstance;
// };

class ChatSocketManager {
  socket: Socket;

  constructor() {
    console.log("creating new socket instance");
    const chatNamespace: string = env.CHAT_SOCKET_ROOT + env.SOCKET_NAMESPACE;
    this.socket = io(chatNamespace, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ["websocket"],
      withCredentials: true,
    });
  }

  connect() {
    if (this.socket.connected) return;

    this.socket.connect();

    this.socket.on("connect", () => {
      toast("Socket Connection", {
        description: "You are successfully connected!",
      });
    });

    this.socket.on("reconnect", () => {
      toast("Socket Connection", {
        description: "You are successfully re-connected!",
      });
    });

    this.socket.on("reconnect_attempt", (attempt) => {
      toast("Socket Connection", {
        description: "Reconnecting to the socket!",
      });
    });

    this.socket.on("connect_error", (err) => {
      toast("Socket Connection Error", {
        description: err.message,
      });
    });
  }

  onFriendDisconnect(callback: (data: any) => void) {
    this.socket.on("friendDisconnect", callback);
  }

  onFriendConnect(callback: (data: any) => void) {
    this.socket.on("friendConnect", callback);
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
      }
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
        }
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
        message?.receivedAt ?? new Date().toISOString()
      );
    });
  }

  markMessageAsRead(sender: string) {
    this.socket.emit("markMessageAsRead", { sender });
  }
  // Optional helpers
  disconnect() {
    this.socket.off("connect");
    this.socket.off("reconnect");
    this.socket.disconnect();
  }

  offUserData(callback?: (data: any) => void) {
    this.socket.off("userData", callback);
  }

  offPrivateChat(callback?: (data: any) => void) {
    this.socket.off("privateMessage", callback);
    this.socket.off("privateMessageSent", callback);
    this.socket.off("privateMessageReceived", callback);
  }
}

export const chatSocket = new ChatSocketManager();
