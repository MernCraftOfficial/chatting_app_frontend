import { Input } from "../ui/input";
import { Friend, useFriends } from "@/custom-hooks/chatboard/useFriends";
import { Group, useGroups } from "@/custom-hooks/chatboard/useGroups";
import { useSearch } from "@/custom-hooks/chatboard/useSearch";
import { useEffect } from "react";
let timer: ReturnType<typeof setTimeout> | null = null;

export function SearchInput({ activeTab }: { activeTab: string }) {
  const serverRoot = process.env.NEXT_PUBLIC_SERVER_ROOT;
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
        if (friend?.email.includes(searchValue)) {
          return true;
        }
        return false;
      }) ?? null;

    return friendList;
  };

  const handleSearchUser = (searchValue: string) => {
    const controller = new AbortController();

    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      let friendList = searchFriend(searchValue);
      let groupList = searchGroup(searchValue);

      setSearch({
        apiCall: false,
        apiCallFrom: null,
        searchValue: searchValue ?? null,
        searchedUser: friendList,
        searchedGroup: groupList,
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
        placeholder={`search ${activeTab}`}
        onChange={(e) => handleSearchUser(e.target.value)}
      />
    </div>
  );
}
