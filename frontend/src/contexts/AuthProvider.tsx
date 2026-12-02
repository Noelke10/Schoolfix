import { useEffect, useState, type ReactNode } from "react";

import {
  getAuthFailureMessage,
  getInvalidCredentialsMessage,
  getMissingProfileMessage,
  mapProfileToUser,
  type ProfileRow,
} from "../lib/authProfile";
import { supabase } from "../lib/supabase";
import type { User } from "../types/user";
import { AuthContext } from "./AuthContext";

interface Props {
  children: ReactNode;
}

async function loadProfileForUser(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, first_name, last_name, email, role, department")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("Error loading profile:", error);

    return null;
  }

  if (!data) {
    return null;
  }

  return mapProfileToUser(data as ProfileRow);
}

function AuthProvider({ children }: Props) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  async function applySession(userId: string | undefined) {
    if (!userId) {
      setCurrentUser(null);
      setProfileError(null);

      return;
    }

    const user = await loadProfileForUser(userId);

    if (user) {
      setCurrentUser(user);
      setProfileError(null);
    } else {
      setCurrentUser(null);
      setProfileError(getMissingProfileMessage());
    }
  }

  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Error restoring session:", error);

        if (active) {
          setProfileError(getAuthFailureMessage());
          setIsAuthReady(true);
        }

        return;
      }

      if (active) {
        await applySession(data.session?.user.id);
        setIsAuthReady(true);
      }
    }

    void initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) {
        return;
      }

      void applySession(session?.user.id);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signIn(
    email: string,
    password: string,
  ): Promise<{ error: string | null }> {
    setProfileError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      if (error.message.toLowerCase().includes("invalid login credentials")) {
        return { error: getInvalidCredentialsMessage() };
      }

      console.error("Sign-in error:", error);

      return { error: getAuthFailureMessage() };
    }

    if (!data.user) {
      return { error: getAuthFailureMessage() };
    }

    const user = await loadProfileForUser(data.user.id);

    if (!user) {
      await supabase.auth.signOut();
      const message = getMissingProfileMessage();
      setCurrentUser(null);
      setProfileError(message);

      return { error: message };
    }

    setCurrentUser(user);
    setProfileError(null);

    return { error: null };
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign-out error:", error);
    }

    setCurrentUser(null);
    setProfileError(null);
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthReady,
        profileError,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;