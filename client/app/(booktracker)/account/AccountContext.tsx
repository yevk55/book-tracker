"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type User = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  bio?: string;
  role: "READER" | "AUTHOR" | "ADMIN";
  //reader
  favoriteGenre?: string;
  readingGoal?: number;
  //author
  penName?: string;
  website?: string;
  verified?: boolean;
  //admin
  adminSince?: string;
  permissions?: string[];
};

type AccountContextValue = {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  return (
    <AccountContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}
