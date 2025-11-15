"use client";
import React, { useState } from "react";
import { Button } from "../../../components/ui/button";
import { SendHorizontal } from "lucide-react";

import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";

import { AudioPlayer, Recording, RecordingButton } from "./audioRecording";
import { TextAreaInput } from "./textAreaInput";
import { chatSocket } from "@/lib/socket.io";
import { useUser } from "@/contexts/userContext";

export default function MessageInput() {
  const { activeChat } = useActiveChat();
  const { user } = useUser();
  const [sendMessage, setSendMessage] = useState(false);
  const [textAreaValue, setTextAreaValue] = useState<string>("");
  const [attachment, setAttachment] = useState<string>("");
  const [recording, setRecording] = useState<boolean>(false);
  const handleFormSumbit = (e?: React.FormEvent) => {
    console.log(user, activeChat);
    if (user?._id && activeChat?._id) {
      chatSocket.sendPrivateMessage(user?._id, activeChat?._id, textAreaValue);
    }
    e?.preventDefault();
    reset();
    console.log("clicked");
  };

  const reset = () => {
    setTextAreaValue("");
    setAttachment("");
    setRecording(false);
    setSendMessage(false);
  };

  return (
    <section className="w-full flex flex-col justify-center items-center">
      {recording && <AudioPlayer />}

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
