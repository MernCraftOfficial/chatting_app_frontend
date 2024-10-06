import { createContext, ReactNode, useContext, useState } from "react";

interface Group {
  _id: string;
  title: string;
  description: string;
  profilePictureUrl: string;
  members: Array<String>;
  createdAt: Date;
  updatedAt: Date;
}

interface GroupContextProps {
  groups: Group[] | null;
  setGroups: (groups: Group[]) => null | void;
  addGroup: (group: Group) => null | void;
}

const GroupContext = createContext<GroupContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [groups, setGroups] = useState<Group[] | null>(null);

  const addGroup = () => null;
  return (
    <GroupContext.Provider value={{ groups, setGroups, addGroup }}>
      {children}
    </GroupContext.Provider>
  );
}

export const useGroups = () => {
  const context = useContext(GroupContext);
  if (context === null) {
    throw new Error("Context is null");
  }
  return context;
};
