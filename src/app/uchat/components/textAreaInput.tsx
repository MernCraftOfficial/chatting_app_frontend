import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Paperclip, SmilePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import EmojiPicker, {
  Categories,
  EmojiClickData,
  Theme,
} from "emoji-picker-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { getMessageType } from "@/helpers/commonHelper";
import { Attachment } from "../contexts/messagesContext";

type TextAreaInputProps = {
  textAreaValue: string;
  setTextAreaValue: React.Dispatch<React.SetStateAction<string>>;
  attachment: Attachment | null;
  setAttachment: React.Dispatch<React.SetStateAction<Attachment | null>>;
  setSendMessage: React.Dispatch<React.SetStateAction<boolean>>;
  handleFormSumbit: Function;
};

export function TextAreaInput({
  textAreaValue,
  setTextAreaValue,
  setSendMessage,
  handleFormSumbit,
  attachment,
  setAttachment,
}: TextAreaInputProps) {
  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setTextAreaValue(value);

    if (value) {
      setSendMessage(true);
      return;
    }

    setSendMessage(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent newline
      handleFormSumbit();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const messageType = getMessageType(file);

    const attachment = {
      file,
      messageType,
      url: URL.createObjectURL(file),
    };

    setAttachment(attachment);
  };

  return (
    <div className="group relative w-full flex justify-center items-center">
      <EmojiPopover setTextAreaValue={setTextAreaValue} />
      <Textarea
        placeholder="Type Your Message Here..."
        className={cn(
          "rounded-full min-h-10 max-h-20 resize-y pl-10 overflow-hidden md:text-md lg:text-lg xl:text-xl",
        )}
        value={textAreaValue}
        onChange={handleTextAreaChange}
        onKeyDown={handleKeyDown}
        rows={1}
        data-gramm="true"
        data-gramm_editor="true"
        data-enable-grammarly="true"
      />
      <Label
        htmlFor="file"
        className="flex justify-center items-center cursor-pointer absolute right-2"
      >
        <Paperclip className="opacity-70 hover:opacity-100" />
        <Input
          type="file"
          id="file"
          className="hidden"
          onChange={handleFileSelect}
        />
      </Label>
    </div>
  );
}

export function EmojiPopover({
  setTextAreaValue,
}: {
  setTextAreaValue: React.Dispatch<React.SetStateAction<string>>;
}) {
  const { theme } = useTheme();
  const handleEmojiClick = (emojiData: EmojiClickData, event: MouseEvent) => {
    setTextAreaValue((prev: string) => {
      return prev + emojiData.emoji;
    });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="secondary"
          className="rounded-full p-0 absolute left-2 cursor-pointer opacity-70 hover:opacity-100"
        >
          <SmilePlus className="absolute left-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-full flex justify-center items-center p-0 border-none rounded-lg"
      >
        <EmojiPicker
          className="bg-background"
          width="100%"
          theme={theme as Theme}
          lazyLoadEmojis={true}
          categories={[
            { category: Categories.SUGGESTED, name: "Recently Used" },
            { category: Categories.CUSTOM, name: "Custom" },
            { category: Categories.SMILEYS_PEOPLE, name: "Smilies & People" },
            { category: Categories.ANIMALS_NATURE, name: "Animals & Nature" },
            { category: Categories.FOOD_DRINK, name: "Food & Drink" },
            { category: Categories.TRAVEL_PLACES, name: "Travel & Places" },
            { category: Categories.ACTIVITIES, name: "Activities" },
            { category: Categories.OBJECTS, name: "Objects" },
            { category: Categories.SYMBOLS, name: "Symbols" },
          ]}
          onEmojiClick={handleEmojiClick}
        />
      </PopoverContent>
    </Popover>
  );
}
