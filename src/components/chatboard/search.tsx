import { Input } from "../ui/input";
import { Friend, useFriends } from "@/custom-hooks/chatboard/useFriends";
import { Group, useGroups } from "@/custom-hooks/chatboard/useGroups";
import { useSearch } from "@/custom-hooks/chatboard/useSearch";
let timer: ReturnType<typeof setTimeout> | null = null;

export function SearchInput({ activeTab }: { activeTab: string }) {
  const serverRoot = process.env.NEXT_PUBLIC_SERVER_ROOT;
  const { setSearch } = useSearch();
  const { friends } = useFriends();
  const { groups } = useGroups();

  const handleSearchUser = (searchValue: string) => {
    const controller = new AbortController();
    const signal = controller.signal;

    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      const friendList: Friend[] | null =
        friends?.filter((friend) => {
          if (friend?.email.includes(searchValue)) {
            return true;
          }
          return false;
        }) ?? null;

      const groupList: Group[] | null =
        groups?.filter((group) => {
          if (group?.title.includes(searchValue)) {
            return true;
          }
          return false;
        }) ?? null;

      setSearch({
        searchValue: searchValue ?? null,
        searchedUser: friendList,
        searchedGroup: groupList,
      });
    }, 500);

    // fetch(`${serverRoot}/${tab}?search=${search}`, {
    //   signal: signal,
    // })
    //   .then((response) => response.json())
    //   .then((response) => {
    //     setUserList(response.user);
    //     // handle success
    //   });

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
