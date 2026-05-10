import { MessageType } from "@/app/uchat/contexts/messagesContext";

export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number = 500,
) {
  let timeout: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function getMessageType(file: File): MessageType {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("audio/")) return "audio";
  return "file";
}
