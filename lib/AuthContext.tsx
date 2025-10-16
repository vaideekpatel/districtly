import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import { useRouter, useSegments } from "expo-router";
import * as SecureStore from "expo-secure-store";

// Define the shape of our authentication context
interface AuthContextType {
  session: Session | null;
  isLoading: boolean; // Add a loading state
}

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook to use the authentication context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// AuthProvider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Initial loading state
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Check for session on mount
    const checkSession = async () => {
      setIsLoading(true);
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();
      if (error) {
        console.error("Error getting session:", error.message);
      }
      setSession(session);
      setIsLoading(false);
    };

    checkSession();

    // Set up real-time session listener
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  // Redirect logic based on authentication state
  useEffect(() => {
    if (isLoading) return; // Don't run redirect logic until session check is complete

    const inAuthGroup = segments[0] === "login" || segments[0] === "signup";

    if (session && inAuthGroup) {
      // User is logged in, but on a login/signup screen, redirect to home
      router.replace("/");
    } else if (!session && !inAuthGroup) {
      // User is not logged in and not on an auth screen, redirect to login
      router.replace("/login");
    }
  }, [session, segments, isLoading, router]);

  return (
    <AuthContext.Provider value={{ session, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
