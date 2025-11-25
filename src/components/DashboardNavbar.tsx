"use client";

import Link from "next/link";
import { MessageCircle, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { ref, get, query, orderByChild, equalTo, onValue } from "firebase/database";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
import { NotificationBell } from "@/components/NotificationBell";

export function DashboardNavbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        // Fetch user profile data from Firebase
        try {
          const userRef = ref(database, `users/${currentUser.uid}`);
          const snapshot = await get(userRef);
          
          if (snapshot.exists()) {
            const userData = snapshot.val();
            setUserProfile(userData);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
        
        // Listen for unread messages
        const roomsRef = ref(database, 'rooms');
        const q = query(roomsRef, orderByChild(`participants/${currentUser.uid}`), equalTo(true));
        
        const unsubscribeRooms = onValue(q, async (snapshot) => {
          if (!snapshot.exists()) {
            setUnreadCount(0);
            return;
          }
          
          let totalCount = 0;
          const rooms = snapshot.val();
          
          // For each room, check for unread messages
          for (const roomId in rooms) {
            const messagesRef = ref(database, `messages/${roomId}`);
            const messagesSnapshot = await get(messagesRef);
            
            if (messagesSnapshot.exists()) {
              const messages = messagesSnapshot.val();
              for (const messageId in messages) {
                const message = messages[messageId];
                // Count messages sent by others that are not marked as read
                if (message.receiverId === currentUser.uid && message.status !== "read") {
                  totalCount++;
                }
              }
            }
          }
          
          setUnreadCount(totalCount);
        });
        
        return () => {
          unsubscribeRooms();
        };
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Initialize Cloudinary
  const cld = new Cloudinary({ cloud: { cloudName: 'debzmeeyp' } });

  return (
    <header className="bg-surface border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left side - Logo and site name */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo.png" alt="SwapMySkill Logo" className="h-8 w-8" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent font-roboto-flex">
                SwapMySkill
              </span>
            </Link>
          </div>
          
          {/* Right side - Icons */}
          <div className="flex items-center space-x-4">
            {/* Chat Icon */}
            <motion.button 
              className="p-2 rounded-full text-foreground hover:bg-subtle relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Chat"
              onClick={() => router.push('/contacts')}
            >
              <MessageCircle className="h-5 w-5" />
              {/* Notification badge */}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </motion.button>
            
            {/* Notifications Icon */}
            <NotificationBell />
            
            {/* Profile Link */}
            <Link href="/profile" className="p-2 rounded-full text-foreground hover:bg-subtle" aria-label="Profile">
              {userProfile?.profileImageUrl ? (
                <img 
                  src={userProfile.profileImageUrl} 
                  alt="Profile" 
                  className="rounded-full w-6 h-6 object-cover" 
                />
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </Link>
            
            {/* Settings Icon */}
            <motion.button 
              className="p-2 rounded-full text-foreground hover:bg-subtle"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Settings"
              onClick={() => router.push('/settings')}
            >
              <Settings className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}