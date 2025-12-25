import {
  createContext,
  useContext,
  FC,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { Username, UserStatus, UserRoles } from "@/types/common";
import env from "@/lib/env";
import { userGetMe } from "@/api-calls/userApiCalls";
import { useQuery } from "./queryContext";
import { usePathname } from "next/navigation";

export interface User {
  _id: string;
  username?: Username | null;
  email: string;
  profilePictureUrl: string;
  status: UserStatus;
  lastSeen: Date;
  language: string;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
  token: string;
}

interface UserContextProps {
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

interface UserProviderProps {
  children: ReactNode;
}

const UserContext = createContext<UserContextProps | null>(null);
export const Provider: FC<UserProviderProps> = ({ children }) => {
  const { call } = useQuery();
  const pathname = usePathname();
  let DEFAULT_USER = null;
  if (env.APP_ENV == "dev") {
    DEFAULT_USER = env.DEFAULT_USER;
  }

  const [user, setUser] = useState<User | null>(DEFAULT_USER);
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

  useEffect(() => {
    if (pathname.includes("auth")) {
      return;
    }

    (async () => {
      const apiResponse = await call(() => userGetMe());
      if (apiResponse?.success) {
        setUser(apiResponse?.data);
      }
    })();
  }, [call, pathname]);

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

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("User context is null");
  }
  return context;
};
