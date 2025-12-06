import { io, Socket } from "socket.io-client";
import env from "@/lib/env";
import { toast } from "sonner";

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
    });
  }

  connect(userId: string) {
    if (this.socket.connected) return;

    this.socket.connect();

    this.socket.on("connect", () => {
      this.sendUserData(userId);
    });

    this.socket.on("reconnect", () => {
      this.sendUserData(userId);
    });

    this.socket.on("reconnect_attempt", (attempt) => {
      toast("Socket Connection", {
        description: "Reconnecting to the socket!",
      });
    });
  }

  sendUserData(userId: string) {
    this.socket.emit("userData", { _id: userId }, (ack: string) => {
      toast("Socket Connection", {
        description: ack,
      });
    });
  }

  onUserData(callback: (data: any) => void) {
    this.socket.on("userData", callback);
  }

  sendPrivateMessage(senderId: string, receiverId: string, content: any) {
    const timeStamp = new Date().toISOString();
    this.socket.emit(
      "privateMessage",
      {
        timeStamp: timeStamp,
        content: content,
        sender: senderId,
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

  onPrivateMessageReceived(callBack: Function) {
    this.socket.on("privateMessageReceived", (message) => {
      console.log("message received");
      const receivedAt = new Date().toISOString();
      callBack({ ...message, receivedAt });
      this.socket.emit(
        "privateMessageReceived",
        {
          _id: message?._id,
          receiver: message?.receiver,
          sender: message?.sender,
          receivedAt: receivedAt,
        },
        (ack: string) => {
          toast("Message Status", {
            description: ack,
          });
        }
      );
    });
  }

  onMessageStatusChanged(callBack: Function) {
    this.socket.on("messageStatusChanged", (message) => {
      callBack(message);
    });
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
