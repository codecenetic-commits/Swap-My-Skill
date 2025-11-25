"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, database } from "@/lib/firebase";
import { 
  ref, 
  get, 
  query, 
  orderByChild, 
  equalTo, 
  onValue 
} from "firebase/database";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { ArrowLeft, Search } from "lucide-react";

interface Contact {
  uid: string;
  displayName: string;
  profileImageUrl: string;
  lastMessage: string;
  lastMessageTime: number;
  unreadCount: number;
  isOnline?: boolean;
  lastSeen?: number;
}

export default function ContactsClient() {
  const router = useRouter();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch contacts with active conversations
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/auth");
        return;
      }
      
      setUser(currentUser);
      
      // Listen for rooms where the current user is a participant
      const roomsRef = ref(database, 'rooms');
      const q = query(roomsRef, orderByChild(`participants/${currentUser.uid}`), equalTo(true));
      
      const unsubscribeRooms = onValue(q, async (snapshot) => {
        if (!snapshot.exists()) {
          setContacts([]);
          setFilteredContacts([]);
          setLoading(false);
          return;
        }
        
        const rooms = snapshot.val();
        const contactPromises: Promise<Contact | null>[] = [];
        
        // For each room, find the other participant and get their info
        for (const roomId in rooms) {
          const room = rooms[roomId];
          const otherUserId = Object.keys(room.participants).find(
            uid => uid !== currentUser.uid
          );
          
          if (otherUserId) {
            contactPromises.push(fetchContactData(otherUserId, roomId));
          }
        }
        
        const resolvedContacts = await Promise.all(contactPromises);
        const validContacts = resolvedContacts.filter(
          contact => contact !== null
        ) as Contact[];
        
        // Sort by last message time (most recent first)
        const sortedContacts = validContacts.sort(
          (a, b) => b.lastMessageTime - a.lastMessageTime
        );
        
        setContacts(sortedContacts);
        setFilteredContacts(sortedContacts);
        setLoading(false);
      });
      
      return () => {
        unsubscribeRooms();
      };
    });
    
    return () => unsubscribe();
  }, []);

  // Filter contacts based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredContacts(contacts);
      return;
    }
    
    const filtered = contacts.filter(contact => 
      contact.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setFilteredContacts(filtered);
  }, [searchQuery, contacts]);

  // Fetch contact data including last message and unread count
  const fetchContactData = async (userId: string, roomId: string): Promise<Contact | null> => {
    try {
      // Fetch user profile
      const userRef = ref(database, `users/${userId}`);
      const userSnapshot = await get(userRef);
      
      if (!userSnapshot.exists()) {
        return null;
      }
      
      const userData = userSnapshot.val();
      
      // Fetch last message in the room
      const messagesRef = ref(database, `messages/${roomId}`);
      const messagesSnapshot = await get(messagesRef);
      
      let lastMessage = "";
      let lastMessageTime = 0;
      let unreadCount = 0;
      
      if (messagesSnapshot.exists()) {
        const messages = messagesSnapshot.val();
        const messagesList = Object.values(messages).sort(
          (a: any, b: any) => b.createdAt - a.createdAt
        );
        
        if (messagesList.length > 0) {
          const latestMessage: any = messagesList[0];
          lastMessage = latestMessage.text;
          lastMessageTime = latestMessage.createdAt;
          
          // Count unread messages
          messagesList.forEach((msg: any) => {
            if (msg.receiverId === user?.uid && msg.status !== "read") {
              unreadCount++;
            }
          });
        }
      }
      
      return {
        uid: userId,
        displayName: userData.displayName || "Unknown User",
        profileImageUrl: userData.profileImageUrl || "",
        lastMessage,
        lastMessageTime,
        unreadCount,
        isOnline: userData.isOnline || false,
        lastSeen: userData.lastSeen || 0
      };
    } catch (error) {
      console.error("Error fetching contact data:", error);
      return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.back()}
                className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 mr-2"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Contacts</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Contacts List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-200 dark:bg-gray-800 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
              {searchQuery ? "No contacts found" : "No conversations yet"}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchQuery 
                ? "Try adjusting your search term" 
                : "Start a conversation with someone from your dashboard"}
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredContacts.map((contact) => (
                <li 
                  key={contact.uid} 
                  className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                  onClick={() => router.push(`/chat?userId=${contact.uid}`)}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 relative">
                      {contact.profileImageUrl ? (
                        <img 
                          src={contact.profileImageUrl} 
                          alt={contact.displayName} 
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="bg-gray-200 dark:bg-gray-700 rounded-full w-12 h-12 flex items-center justify-center">
                          <span className="text-lg font-bold text-gray-500 dark:text-gray-400">
                            {contact.displayName.charAt(0)}
                          </span>
                        </div>
                      )}
                      {contact.isOnline && (
                        <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white dark:ring-gray-900"></span>
                      )}
                    </div>
                    
                    <div className="ml-4 flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {contact.displayName}
                        </h3>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(contact.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                          {contact.lastMessage || "No messages yet"}
                        </p>
                        {contact.unreadCount > 0 && (
                          <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-blue-500 text-white text-xs">
                            {contact.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}