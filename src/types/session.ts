export type UserId = string;

export type Session =
  | { kind: "guest" }
  | { kind: "authenticated"; userId: UserId };

export type UserProfile = {
  id: UserId;
  displayName: string | null;
};
