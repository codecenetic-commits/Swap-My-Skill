"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { ref, onValue, query, orderByChild, equalTo } from "firebase/database";

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  type: "message" | "system";
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  addNotificationWithId: (notification: Omit<Notification, "id" | "timestamp" | "read">, id: string) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  unreadCount: number;
  requestPermission: () => Promise<boolean>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Initialize user auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    
    return () => unsubscribe();
  }, []);

  // Listen for new messages and create notifications
  useEffect(() => {
    if (!user) return;

    // Listen for rooms where the user is a participant
    const roomsRef = ref(database, 'rooms');
    const q = query(roomsRef, orderByChild(`participants/${user.uid}`), equalTo(true));
    
    const unsubscribeRooms = onValue(q, (snapshot) => {
      if (!snapshot.exists()) return;
      
      const rooms = snapshot.val();
      
      // For each room, listen for new messages
      Object.keys(rooms).forEach((roomId) => {
        const messagesRef = ref(database, `messages/${roomId}`);
        const messagesQuery = query(messagesRef, orderByChild("createdAt"));
        
        onValue(messagesQuery, (messagesSnapshot) => {
          if (!messagesSnapshot.exists()) return;
          
          const messages = messagesSnapshot.val();
          
          // Check for new messages (sent by others to this user)
          Object.keys(messages).forEach((messageId) => {
            const message = messages[messageId];
            
            // If this is a new message sent to the current user
            if (
              message.receiverId === user.uid && 
              message.senderId !== user.uid && 
              message.status !== "read" &&
              !notifications.some(n => n.id === messageId)
            ) {
              // Create notification with message ID to prevent duplicates
              const notification: Omit<Notification, "id" | "timestamp" | "read"> = {
                title: "New Message",
                message: message.text || "You have a new message",
                type: "message"
              };
              
              addNotificationWithId(notification, messageId);
            }
          });
        });
      });
    });
    
    return () => unsubscribeRooms();
  }, [user, notifications]);

  // Update unread count
  useEffect(() => {
    const unread = notifications.filter(n => !n.read).length;
    setUnreadCount(unread);
  }, [notifications]);

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Show browser notification if permission is granted
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(notification.title, {
          body: notification.message,
          icon: "/logo.png"
        });
      }
    }
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      removeNotification(newNotification.id);
    }, 5000);
  };

  const addNotificationWithId = (notification: Omit<Notification, "id" | "timestamp" | "read">, id: string) => {
    // Check if notification with this ID already exists
    if (notifications.some(n => n.id === id)) {
      return; // Prevent duplicate notifications
    }
    
    const newNotification: Notification = {
      ...notification,
      id: id,
      timestamp: Date.now(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Show browser notification if permission is granted
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(notification.title, {
          body: notification.message,
          icon: "/logo.png"
        });
      }
    }
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      removeNotification(newNotification.id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const requestPermission = async (): Promise<boolean> => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      return false;
    }
    
    if (Notification.permission === "granted") {
      return true;
    }
    
    const permission = await Notification.requestPermission();
    return permission === "granted";
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      addNotification,
      addNotificationWithId,
      removeNotification,
      clearNotifications,
      unreadCount,
      requestPermission
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}