import { createContext } from "react";

import type { User } from "../types/user";

export interface AuthContextType {
  currentUser: User | null;
  isAuthReady: boolean;
  profileError: string | null;

  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);