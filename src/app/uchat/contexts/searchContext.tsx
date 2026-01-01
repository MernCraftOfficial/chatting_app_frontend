import { createContext, ReactNode, useContext, useState } from "react";
import { Friend, useFriends } from "./friendsContext";
import { Group, useGroups } from "./groupsContext";

export type CallFrom = "GROUPS" | "FRIENDS";

export interface UseStateProps {
  searchValue: string | null;
  searchedUser: Friend[] | null;
  searchedGroup: Group[] | null;
  apiSearchResult: Group[] | Friend[];
}

interface SearchContextProps {
  search: UseStateProps | null;
  setSearch: (
    searchValue:
      | UseStateProps
      | null
      | ((prev: UseStateProps | null) => UseStateProps)
  ) => null | void;
}

const SearchContext = createContext<SearchContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const { friends } = useFriends();
  const { groups } = useGroups();
  const [search, setSearch] = useState<UseStateProps | null>({
    searchValue: null,
    searchedUser: friends,
    searchedGroup: groups,
    apiSearchResult: [],
  });
  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("Search context is null");
  }
  return context;
};
