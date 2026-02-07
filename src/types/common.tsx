export type UserRoles = "super_admin" | "admin" | "user" | "guest";
export type UserStatus = "active" | "busy" | "away" | "offline";
export type Username = { firstname?: string; lastname?: String };
export type FriendStatus = UserStatus;
export type RequestStatus = "pending" | "accepted" | "blocked";
export type RelationType = "friend" | "group";
export interface Response {
  success: boolean;
  message: string;
  data: any;
}
