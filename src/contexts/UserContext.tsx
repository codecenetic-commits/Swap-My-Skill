"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { ref, onValue } from "firebase/database";

interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string;
  bio: string;
  skillsOffered: string[];
  skillsSeeking: string[];
  location: string;
  availability: string;
  profession: string;
  profileImageUrl: string;
  createdAt: string;
  lastUpdated: string;
  // Settings specific fields
  notifications?: {
    emailNotifications: boolean;
    inAppAlerts: boolean;
    messageNotifications: boolean;
  };
  privacy?: {
    profileVisibility: "public" | "private" | "friends";
    dataSharing: boolean;
    showEmail: boolean;
  };
}

interface UserContextType {
  user: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch user profile data from Firebase
        const userRef = ref(database, `users/${currentUser.uid}`);
        onValue(userRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setUserProfile(data);
          } else {
            setUserProfile(null);
          }
        });
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <UserContext.Provider value={{ user, userProfile, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}