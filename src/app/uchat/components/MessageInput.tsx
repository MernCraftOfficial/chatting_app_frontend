"use client";
import React, { useState } from "react";
import { Button } from "../../../components/ui/button";
import { SendHorizontal } from "lucide-react";

import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";

import { AudioPlayer, Recording, RecordingButton } from "./audioRecording";
import { TextAreaInput } from "./textAreaInput";
import { chatSocket } from "@/lib/socket.io";
import { useUser } from "@/contexts/userContext";
import { toast } from "sonner";
import { Attachment, Message } from "../contexts/messagesContext";
import { DisplayImageVideoFileAudio } from "./chatArea";
import messageApi from "@/api-calls/messageApiCalls";
import { useQuery } from "@/contexts/queryContext";

export default function MessageInput() {
  const { activeChat } = useActiveChat();
  const { call, loading } = useQuery();
  const { user } = useUser();
  const [sendMessage, setSendMessage] = useState(false);
  const [textAreaValue, setTextAreaValue] = useState<string>("");
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [recording, setRecording] = useState<boolean>(false);
  const handleFormSumbit = (e?: React.FormEvent) => {
    if (user?._id && activeChat?._id && textAreaValue) {
      const message: Partial<Message> = {
        content: textAreaValue,
        receiver: activeChat?._id,
        messageType: "text",
        createdAt: new Date().toISOString(),
      };
      if (loading) {
        toast("Message", { description: "Sending message..." });
      }

      call(() => messageApi?.createMessageForReceiver(message));
    }
    e?.preventDefault();
    reset();
  };

  const reset = () => {
    setTextAreaValue("");
    setAttachment(null);
    setRecording(false);
    setSendMessage(false);
  };

  return (
    <section
      className={`w-full flex flex-col justify-center items-center ${loading ? "opacity-50" : ""}`}
    >
      {recording && <AudioPlayer />}
      {!recording && attachment !== null ? (
        <div className="flex justify-start items-center ml-10 w-full cursor-pointer">
          <DisplayImageVideoFileAudio
            messageType={attachment?.messageType}
            media={attachment}
          />
        </div>
      ) : (
        ""
      )}
      <form
        id="chatForm"
        className="w-full flex justify-center items-center gap-1 p-2"
        onSubmit={handleFormSumbit}
      >
        {recording && <Recording recording={recording} reset={reset} />}

        {!recording && (
          <TextAreaInput
            handleFormSumbit={handleFormSumbit}
            textAreaValue={textAreaValue}
            setTextAreaValue={setTextAreaValue}
            attachment={attachment}
            setAttachment={setAttachment}
            setSendMessage={setSendMessage}
          />
        )}

        {sendMessage ? (
          <Button
            type="submit"
            variant="secondary"
            className="h-10 w-10 rounded-full p-3"
          >
            <SendHorizontal />
          </Button>
        ) : (
          <RecordingButton
            setRecording={setRecording}
            setSendMessage={setSendMessage}
          />
        )}
      </form>
    </section>
  );
}
