import { createContext, useContext, FC, ReactNode, useState } from "react";

type UserRoles = "ADMIN" | "USER" | "GUEST";
type UserStatus = "ACTIVE" | "BUSY" | "INACTIVE";
type Username = { firstname?: String; lastname?: String };

interface User {
  id: String;
  username?: Username | null;
  email: String;
  profilePictureUrl: String;
  status: UserStatus;
  isOnline: boolean;
  lastSeen: Date;
  language: String;
  createdAt: Date;
  updatedAt: Date;
  role: UserRoles;
  isVerified: boolean;
  jwtToken: String;
}

interface userContextProps {
  user: User | null;
  setUser: (user: User | null) => null | void;
  setEmail: (email: String) => null | void;
  setUsername: (username: Username) => null | void;
  setIsVerified: (isVerified: boolean) => null | void;
  setUpdatedAt: (updatedAt: Date) => null | void;
  setLanguage: (language: String) => null | void;
  setStatus: (status: UserStatus) => null | void;
  setRoles: (role: UserRoles) => null | void;
  setProfilePictureUrl: (profilePictureUrl: String) => null | void;
}

interface userProviderProps {
  children: ReactNode;
}

const UserContext = createContext<userContextProps | null>(null);
export const Provider: FC<userProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const setEmail = (email: String) => {
    return null;
  };
  const setUsername = (username: Username) => {
    return null;
  };
  const setIsVerified = (isVerified: boolean) => {
    return null;
  };
  const setUpdatedAt = (updatedAt: Date) => {
    return null;
  };
  const setLanguage = (language: String) => {
    return null;
  };
  const setStatus = (status: String) => {
    return null;
  };
  const setRoles = (role: UserRoles) => {
    return null;
  };
  const setProfilePictureUrl = (profilePictureUrl: String) => {
    return null;
  };
  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        setEmail,
        setUsername,
        setIsVerified,
        setUpdatedAt,
        setLanguage,
        setStatus,
        setRoles,
        setProfilePictureUrl,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
