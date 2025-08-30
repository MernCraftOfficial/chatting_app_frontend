import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import {
  ActiveChat,
  useActiveChat,
} from "@/custom-hooks/chatboard/useActiveChat";
import {
  CallFrom,
  useSearch,
  UseStateProps,
} from "@/custom-hooks/chatboard/useSearch";
import { Group } from "@/custom-hooks/chatboard/useGroups";
import { Button } from "../ui/button";
import { profileBackground } from "@/helpers/profileBackgroundColor";
import { getGroupBySearchValue } from "@/helpers/userApiCalls";

export function GroupsList() {
  const { search } = useSearch();
  const groupList = search?.searchedGroup;

  if (!groupList || groupList?.length === 0) {
    return <NoGroupFound searchValue={search?.searchValue ?? null} />;
  }

  return (
    <>
      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        {groupList?.map((group) => (
          <div key={group._id}>
            <GroupBlock group={group} />
          </div>
        ))}
      </ScrollArea>
    </>
  );
}

export function GroupBlock({ group }: { group: Group }) {
  const { activeChat, setActiveChat } = useActiveChat();
  const activeGroup: ActiveChat = {
    _id: group?._id,
    title: group?.title,
    description: group?.description,
    isGroup: true,
    profilePictureUrl: group?.profilePictureUrl,
    language: group?.language,
    members: group?.members,
    createdAt: group?.createdAt,
    updatedAt: group?.updatedAt,
  };

  return (
    <div
      className={`mr-[10px] ${
        activeChat?._id === group._id
          ? "!bg-highlight !text-highlight-foreground"
          : ""
      } text-sm flex justify-between gap-2 items-center cursor-pointer p-2 chat-members-profile hover:opacity-80 `}
      id={`group_${group._id}`}
      onClick={() => setActiveChat(activeGroup)}
    >
      <div className="flex justify-start gap-2 items-center">
        <GroupAvatar
          title={group?.title}
          description={group?.description}
          profilePictureUrl={group?.profilePictureUrl}
        />
      </div>
      <div className="flex justify-center items-center gap-2 rounded-full">
        <Badge className="w-full rounded-full flex justify-center items-center text-[8px]">
          99
        </Badge>
      </div>
    </div>
  );
}

export function GroupAvatar({
  className,
  title,
  description,
  profilePictureUrl,
}: {
  className?: string;
  title?: string;
  description?: string;
  profilePictureUrl?: string;
}) {
  const avatarBackground: string =
    profileBackground[title?.charAt(0)?.toLowerCase() ?? "a"] ?? "yellow";

  return (
    <div className="flex justify-center items-center">
      <Avatar className={cn(className)}>
        <AvatarImage
          height={50}
          width={50}
          src={profilePictureUrl}
          alt="user profile picture"
        />
        <AvatarFallback
          className="text-foreground"
          style={{ backgroundColor: avatarBackground }}
        >
          {title?.substring(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {(title || description) && (
        <div className="user-details px-2 flex justify-center flex-col items-start gap-0 text-xs font-bold">
          {title && <p className="user-name inline">{title}</p>}
          {description && <p className="user-email inline">{description}</p>}
        </div>
      )}
    </div>
  );
}

function NoGroupFound({ searchValue }: { searchValue: string | null }) {
  const { search, setSearch } = useSearch();
  const handleButtonClick = async () => {
    const response: Group[] = await getGroupBySearchValue(searchValue);
    let apiCallFrom: Set<CallFrom> | null = null;

    if (search?.apiCallFrom) {
      apiCallFrom = search?.apiCallFrom;
      apiCallFrom.add("GROUPS");
    } else {
      apiCallFrom = new Set();
      apiCallFrom.add("GROUPS");
    }

    setSearch((prev: UseStateProps | null) => ({
      apiCall: true,
      apiCallFrom: apiCallFrom,
      searchValue: searchValue,
      searchedUser: prev?.searchedUser ?? [],
      searchedGroup: response,
    }));
  };
  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100vh-160px)]">
      {searchValue &&
      (!search?.apiCall || !search?.apiCallFrom?.has("GROUPS")) ? (
        <>
          <p>
            No Group found with <b>"{searchValue}"</b> in your list
          </p>
          <Button onClick={handleButtonClick}>search globally</Button>
        </>
      ) : (
        <>
          <p>No Group Found!</p>
        </>
      )}
    </div>
  );
}
