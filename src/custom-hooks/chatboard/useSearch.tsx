import { createContext, ReactNode, useContext, useState } from "react";
import { Friend, useFriends } from "./useFriends";
import { Group, useGroups } from "./useGroups";

export interface UseStateProps {
  apiCall: boolean;
  searchValue: string | null;
  searchedUser: Friend[] | null;
  searchedGroup: Group[] | null;
}

interface SearchContextProps {
  search: UseStateProps | null;
  setSearch: (
    searchValue: UseStateProps | ((prev: UseStateProps) => UseStateProps) | null
  ) => null | void;
}

const SearchContext = createContext<SearchContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const { friends } = useFriends();
  const { groups } = useGroups();
  const [search, setSearch] = useState<UseStateProps | null>({
    apiCall: false,
    searchValue: null,
    searchedUser: friends,
    searchedGroup: groups,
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
