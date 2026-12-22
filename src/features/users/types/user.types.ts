export interface IUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
}

export interface IUserBlock {
  id: string;
  blockerId: string;
  blockedId: string;
  createdAt: string;
}

export interface IBlockedUser {
  id: string;
  createdAt: string;
  blocked: IUser;
}

export interface IUserSearchResult {
  id: string;
  name: string;
  image: string | null;
}
