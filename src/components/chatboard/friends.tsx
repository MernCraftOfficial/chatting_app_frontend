import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SearchInput } from "./search";

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `member-.${a.length - i}`
);

export function FriendsList() {
  return (
    <>
      <SearchInput tab="user" />
      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        <div className="p-4">
          {tags.map((tag) => (
            <>
              <div key={tag} className="text-sm">
                {tag}
              </div>
              <Separator className="my-2" />
            </>
          ))}
        </div>
      </ScrollArea>
    </>
  );
}
