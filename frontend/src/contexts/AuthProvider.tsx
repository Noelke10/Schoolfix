import { useState } from "react";

import { AuthContext } from "./AuthContext";
import { demoUsers } from "../data/users";
import type { User } from "../types/user";

interface Props {
  children: React.ReactNode;
}

function AuthProvider({ children }: Props) {
  const [currentUser, setCurrentUser] = useState<User | null>(demoUsers[0]);

  function login(user: User) {
    setCurrentUser(user);
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
