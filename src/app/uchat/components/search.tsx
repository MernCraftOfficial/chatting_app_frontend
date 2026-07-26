import { Input } from "../../../components/ui/input";
import { Friend, useFriends } from "@/app/uchat/contexts/friendsContext";
import { Group, useGroups } from "@/app/uchat/contexts/groupsContext";
import { useSearch } from "@/app/uchat/contexts/searchContext";
import { EllipsisVertical, UserPlus, UserRoundPlus } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FriendBlock } from "./friends";
import { ChangeEventHandler, useState } from "react";
import { useQuery } from "@/contexts/queryContext";
import userRelationApi from "@/api-calls/userRelationsApiCalls";
import { getUserBySearchValue } from "@/api-calls/userApiCalls";
import { DialogClose } from "@radix-ui/react-dialog";
import { debounce } from "@/helpers/commonHelper";

let timer: ReturnType<typeof setTimeout> | null = null;

export function SearchInput({ activeTab }: { activeTab: string }) {
  const { setSearch } = useSearch();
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
        if (friend?.email?.includes(searchValue)) {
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

  return (
    <div className="relative my-2">
      <Input
        type="text"
        placeholder={`Search ${activeTab} in your list`}
        className="pr-12"
        onChange={(e) => handleSearch(e.target.value)}
      />
      <ApiSearch activeTab={activeTab} />
    </div>
  );
}

function ApiSearch({ activeTab }: { activeTab: String }) {
  const [apiSearch, setApiSearch] = useState([]);
  const { addFriend, friends } = useFriends();
  const handleApiSearch = debounce(async (e: any) => {
    const searchValue = e?.target?.value;
    if (!searchValue) {
      return false;
    }

    const query = `search=${searchValue}&searchBy=email`;
    const response = await getUserBySearchValue(query);
    if (response?.success) {
      if (friends) {
        response.data = response?.data?.filter((friend: Friend) => {
          return !friends?.some((f) => f._id === friend._id);
        });
      }

      setApiSearch(response?.data);
      return;
    }
    setApiSearch([]);
  });

  const handleNewFriend = (friend: Friend) => {
    (async () => {
      const response = await userRelationApi.createFriendRequest(friend?._id);
      if (response?.success) {
        addFriend({
          ...friend,
          requestStatus: response?.data?.status,
        });
        const newApiSearch = apiSearch?.filter((f: Friend) => {
          return f._id !== friend._id;
        });
        setApiSearch(newApiSearch);
      }
    })();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="absolute right-0 top-1/2 -translate-y-1/2 flex justify-center items-center"
          id="apiSearch"
          name="apiSearch"
          variant={"ghost"}
          size={"xs"}
        >
          <UserPlus className="text-gray-400" size={20} />
        </Button>
      </DialogTrigger>
      <DialogContent className="relative w-screen md:w-1/2 max-w-[100vw] translate-y-0 border-none bg-transparent top-0">
        <Input
          type="text"
          placeholder={`search ${activeTab} by email`}
          className="pr-12 w-full"
          name="apiSearchInput"
          id="apiSearchInput"
          onChange={handleApiSearch}
        />
        {Array.isArray(apiSearch) && apiSearch?.length !== 0 && (
          <ScrollArea className="absolute rounded-md border max-h-[80vh] bg-background">
            {apiSearch?.map((friend: Friend) => (
              <div
                key={friend._id}
                id="newFriend"
                className="flex justify-between items-center w-full"
              >
                <FriendBlock friend={friend} search={true} />
                <DialogClose>
                  <Button
                    onClick={() => handleNewFriend(friend)}
                    variant="ghost"
                    title="Send friend request"
                    className="group hover:bg-transparent"
                  >
                    <UserRoundPlus className="opacity-50 group-hover:opacity-100" />
                  </Button>
                </DialogClose>
              </div>
            ))}
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
