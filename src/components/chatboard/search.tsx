import { Input } from "../ui/input";
import { Friend, useFriends } from "@/custom-hooks/chatboard/useFriends";
import { Group, useGroups } from "@/custom-hooks/chatboard/useGroups";
import { useSearch } from "@/custom-hooks/chatboard/useSearch";
import { UserPlus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FriendBlock } from "./friends";
let timer: ReturnType<typeof setTimeout> | null = null;

export function SearchInput({ activeTab }: { activeTab: string }) {
  const { search, setSearch } = useSearch();
  const { friends } = useFriends();
  const { groups } = useGroups();

  const searchGroup = (searchValue: string) => {
    let groupList: Group[] | null = null;

    groupList =
      groups?.filter((group) => {
        if (group?.title.includes(searchValue)) {
          return true;
        }
        return false;
      }) ?? null;

    return groupList;
  };

  const searchFriend = (searchValue: string) => {
    let friendList: Friend[] | null = null;
    friendList =
      friends?.filter((friend) => {
        if (friend?.email.includes(searchValue)) {
          return true;
        }
        return false;
      }) ?? null;

    return friendList;
  };

  const handleSearch = (searchValue: string) => {
    const controller = new AbortController();

    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      let friendList = searchFriend(searchValue);
      let groupList = searchGroup(searchValue);

      setSearch({
        searchValue: searchValue ?? null,
        searchedUser: friendList,
        searchedGroup: groupList,
        apiSearchResult: [],
      });
    }, 300);

    return () => {
      // cancel the request before component unmounts
      controller.abort();
    };
  };

  const handleApiSearch = async () => {};
  const handleNewFriend = () => {};

  return (
    <div className="relative my-2">
      <Input
        type="text"
        placeholder={`search ${activeTab}`}
        className="pr-12"
        onChange={(e) => handleSearch(e.target.value)}
      />
      <Dialog>
        <DialogTrigger asChild>
          <Button
            className="absolute right-0 top-1/2 -translate-y-1/2 flex justify-center items-center"
            id="apiSearch"
            name="apiSearch"
            variant={"ghost"}
            size={"xs"}
            onClick={handleApiSearch}
          >
            <UserPlus className="text-gray-400" size={20} />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Username</Label>
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        {search?.apiSearchResult?.map((friend: Friend) => (
          <div
            key={friend._id}
            id="newFriend"
            onClick={() => handleNewFriend(friend)}
          >
            <FriendBlock friend={friend} />
          </div>
        ))}
      </ScrollArea> */}
    </div>
  );
}
