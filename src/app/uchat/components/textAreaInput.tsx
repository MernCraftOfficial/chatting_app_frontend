import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Paperclip, SmilePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

type TextAreaInputProps = {
  textAreaValue: string;
  setTextAreaValue: React.Dispatch<React.SetStateAction<string>>;
  attachment: string;
  setAttachment: React.Dispatch<React.SetStateAction<string>>;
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

  return (
    <div className="group relative w-full flex justify-center items-center">
      <EmojiDrawer />
      <Textarea
        placeholder="Type Your Message Here..."
        className={cn(
          "rounded-full min-h-10 max-h-20 resize-y pl-10 overflow-hidden"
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
        <Input type="file" id="file" className="hidden" />
      </Label>
    </div>
  );
}

export function EmojiDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="secondary"
          className="rounded-full p-0 absolute left-2 cursor-pointer opacity-70 hover:opacity-100"
        >
          <SmilePlus className="absolute left-0" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>

          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
