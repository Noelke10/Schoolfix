import { createContext } from "react";
import type { User } from "../types/user";

export interface AuthContextType {
  currentUser: User | null;

  login: (user: User) => void;

  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
