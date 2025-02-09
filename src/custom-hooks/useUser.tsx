import { createContext, useContext, FC, ReactNode, useState } from "react";
import { Username, UserStatus, UserRoles } from "@/types/common";

export interface User {
  id: string;
  username?: Username | null;
  email: string;
  profilePictureUrl: string;
  status: UserStatus;
  lastSeen: Date;
  language: string;
  createdAt: Date;
  updatedAt: Date;
  groupRole: UserRoles;
  isVerified: boolean;
  jwtToken: string;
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
  const [user, setUser] = useState<User | null>({
    id: "user_456",
    username: { firstname: "xyz", lastname: "asfd;;" },
    email: "john.doe@example.com",
    profilePictureUrl: "https://example.com/profiles/john_doe.jpg",
    status: "ACTIVE", // Assuming UserStatus is an enum with values like 'online', 'offline', etc.
    lastSeen: new Date("2024-12-14T10:30:00Z"),
    language: "en",
    createdAt: new Date("2023-01-01T12:00:00Z"),
    updatedAt: new Date("2024-12-14T11:00:00Z"),
    groupRole: "ADMIN", // Assuming UserRoles is an enum with values like 'admin', 'member', etc.
    isVerified: true,
    jwtToken:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiOWY4MmE3YjUtZDRlNi00YzMzLTkyNTQtZGM0YTQ1ZjllMTIzIiwiaWF0IjoxNjk1MDA4NjAwLCJleHAiOjE2OTUwOTUwMDB9.7HB_Y5s3HkWaSFeKXcvHcTnQ-j7jzv7dHoS5WtUpAAw", // Example token
  });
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

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("User context is null");
  }
  return context;
};
