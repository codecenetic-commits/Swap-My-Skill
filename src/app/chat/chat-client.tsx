"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from 'react';
import Script from "next/script";
import { auth, database, storage } from "@/lib/firebase";
import { 
  ref, 
  push, 
  set, 
  onValue, 
  off, 
  query, 
  orderByChild, 
  limitToLast, 
  update,
  remove,
  get,
  endAt
} from "firebase/database";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
// Cloudinary imports for media handling
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
// Firebase Storage imports
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from "firebase/storage";
// Notification context
import { useNotifications } from "@/contexts/NotificationContext";
// Animation libraries
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Register GSAP plugins
gsap.registerPlugin(ScrollToPlugin);

interface Message {
  messageId: string;
  roomId: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: number;
  status: "sent" | "delivered" | "read";
  deleted?: boolean;
  // Media properties
  mediaType?: "image" | "video" | "gif" | "sticker" | "file";
  mediaUrl?: string;
  mediaThumbnailUrl?: string;
  mediaName?: string;
  mediaSize?: number;
  mediaWidth?: number;
  mediaHeight?: number;
}

interface Pagination {
  lastKey: string | null;
  hasMore: boolean;
}

interface Room {
  roomId: string;
  participants: Record<string, boolean>;
  lastMessage: {
    text: string;
    senderId: string;
    createdAt: number;
  };
  createdAt: number;
  updatedAt: number;
}

interface UserProfile {
  uid: string;
  displayName: string;
  profileImageUrl: string;
  isOnline?: boolean;
  lastSeen?: number;
}

export default function ChatClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addNotification } = useNotifications();
  
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [otherUser, setOtherUser] = useState<UserProfile | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<Pagination>({ lastKey: null, hasMore: true });
  
  // Media states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"image" | "video" | "gif" | "sticker" | "file" | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<File | null>(null);
  
  // Popup notification state
  const [showNotification, setShowNotification] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaPreviewRef = useRef<HTMLDivElement>(null);
  
  // Get other user ID from URL params
  const otherUserId = searchParams.get("userId");
  
  // Scroll to bottom of messages with GSAP animation
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      gsap.to(messagesContainerRef.current, {
        duration: 0.5,
        scrollTo: {
          y: messagesEndRef.current.offsetTop,
          autoKill: false
        },
        ease: "power2.out"
      });
    }
  };
  
  // Format date for message grouping
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };
  
  // Group messages by date
  const groupMessagesByDate = () => {
    const grouped: Record<string, Message[]> = {};
    messages.forEach(message => {
      const dateKey = formatDate(message.createdAt);
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(message);
    });
    return grouped;
  };
  
  // Load older messages
  const loadOlderMessages = async () => {
    if (!roomId || !pagination.hasMore) return;
    
    // Don't set loading to true for initial load to avoid UI flicker
    const wasInitialLoad = messages.length === 0;
    if (!wasInitialLoad) {
      setLoading(true);
    }
    
    try {
      let messagesQuery;
      let useFallback = false;
      
      if (pagination.lastKey && messages.length > 0) {
        // Load messages before the first message
        // Prepare the query with error handling
        try {
          messagesQuery = query(
            ref(database, `messages/${roomId}`),
            orderByChild("createdAt"),
            endAt(messages[0].createdAt - 1),
            limitToLast(20)
          );
        } catch (indexError) {
          console.warn("Firebase index not defined for createdAt field during query creation. Please deploy Firebase rules with .indexOn: ['createdAt'] for path /messages/$roomId");
          useFallback = true;
        }
      } else {
        // Initial load
        // Prepare the query with error handling
        try {
          messagesQuery = query(
            ref(database, `messages/${roomId}`),
            orderByChild("createdAt"),
            limitToLast(50)
          );
        } catch (indexError) {
          console.warn("Firebase index not defined for createdAt field during query creation. Please deploy Firebase rules with .indexOn: ['createdAt'] for path /messages/$roomId");
          useFallback = true;
        }
      }
      
      // Use fallback query if needed
      if (useFallback || !messagesQuery) {
        messagesQuery = query(
          ref(database, `messages/${roomId}`),
          limitToLast(pagination.lastKey && messages.length > 0 ? 20 : 50)
        );
      }
      
      // Execute the query with error handling
      let snapshot;
      try {
        snapshot = await get(messagesQuery);
      } catch (executionError: any) {
        // If we get an index error during execution, try the fallback
        if (executionError.message && executionError.message.includes("index")) {
          console.warn("Firebase index not defined for createdAt field during query execution. Please deploy Firebase rules with .indexOn: ['createdAt'] for path /messages/$roomId");
          const fallbackQuery = query(
            ref(database, `messages/${roomId}`),
            limitToLast(pagination.lastKey && messages.length > 0 ? 20 : 50)
          );
          snapshot = await get(fallbackQuery);
        } else {
          throw executionError; // Re-throw if it's not an index error
        }
      }
      
      if (snapshot.exists()) {
        const messagesData = snapshot.val();
        const messagesList: Message[] = Object.keys(messagesData)
          .map(key => ({
            messageId: key,
            ...messagesData[key]
          }))
          .sort((a, b) => a.createdAt - b.createdAt);
        
        if (messagesList.length < 20) {
          setPagination(prev => ({ ...prev, hasMore: false }));
        } else {
          const firstMessage = messagesList[0];
          setPagination({
            lastKey: firstMessage.messageId,
            hasMore: true
          });
        }
        
        // Add new messages to the beginning of the list
        setMessages(prev => [...messagesList, ...prev]);
        
        // Mark messages as read for initial load
        if (wasInitialLoad && user) {
          messagesList.forEach(message => {
            if (message.receiverId === user.uid && message.status !== "read") {
              const messageRef = ref(database, `messages/${roomId}/${message.messageId}`);
              update(messageRef, { status: "read" });
            }
          });
        }
      } else {
        setPagination(prev => ({ ...prev, hasMore: false }));
      }
    } catch (error: any) {
      console.error("Error loading older messages:", error);
      // Additional error handling for better user experience
      if (error.message && error.message.includes("index")) {
        console.warn("Please ensure Firebase rules are deployed with proper indexing for optimal performance");
      }
    } finally {
      if (!wasInitialLoad) {
        setLoading(false);
      }
    }
  };
  
  // Create deterministic room ID
  const createRoomId = (uid1: string, uid2: string) => {
    return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
  };
  
  // Initialize chat
  useEffect(() => {
    if (!otherUserId) {
      router.push("/dashboard");
      return;
    }
    
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/auth");
        return;
      }
      
      setUser(currentUser);
      
      // Fetch other user data
      try {
        const userRef = ref(database, `users/${otherUserId}`);
        const snapshot = await get(userRef);
        
        if (snapshot.exists()) {
          setOtherUser({
            uid: otherUserId,
            ...snapshot.val()
          });
        } else {
          console.error("Other user not found");
          router.push("/dashboard");
          return;
        }
        
        // Create or get room
        const newRoomId = createRoomId(currentUser.uid, otherUserId);
        setRoomId(newRoomId);
        
        // Create room if it doesn't exist
        const roomRef = ref(database, `rooms/${newRoomId}`);
        const roomSnapshot = await get(roomRef);
        
        if (!roomSnapshot.exists()) {
          const roomData: Room = {
            roomId: newRoomId,
            participants: {
              [currentUser.uid]: true,
              [otherUserId]: true
            },
            lastMessage: {
              text: "",
              senderId: "",
              createdAt: Date.now()
            },
            createdAt: Date.now(),
            updatedAt: Date.now()
          };
          
          await set(roomRef, roomData);
        }
        
        setLoading(false);
      } catch (error) {
        console.error("Error initializing chat:", error);
        router.push("/dashboard");
      }
    });
    
    return () => unsubscribe();
  }, [otherUserId, router]);
  
  // Listen for messages
  useEffect(() => {
    if (!roomId || !user) return;
    
    // Load initial messages
    loadOlderMessages();
  }, [roomId, user]);
  
  // Listen for typing indicators
  useEffect(() => {
    if (!roomId || !user || !otherUserId) return;
    
    const typingRef = ref(database, `typing/${roomId}/${otherUserId}`);
    
    const unsubscribe = onValue(typingRef, (snapshot) => {
      setOtherUserTyping(snapshot.val() === true);
    });
    
    return () => off(typingRef);
  }, [roomId, user, otherUserId]);
  
  // Update scroll position when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  // Auto-close notification after 3 seconds
  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [showNotification]);
  
  // Send message
  const sendMessage = async () => {
    if ((!newMessage.trim() && !selectedMedia) || !roomId || !user || !otherUserId) return;

    try {
      // If we have selected media, send it as a media message
      if (selectedMedia) {
        handleMediaUpload();
        return;
      }

      // Send text message
      const messageData: Omit<Message, "messageId"> = {
        roomId,
        senderId: user.uid,
        receiverId: otherUserId,
        text: newMessage.trim(),
        createdAt: Date.now(),
        status: "sent"
      };

      // Add message to database
      const newMessageRef = push(ref(database, `messages/${roomId}`));
      await set(newMessageRef, {
        ...messageData,
        messageId: newMessageRef.key
      });

      // Update last message in room
      const roomRef = ref(database, `rooms/${roomId}`);
      await update(roomRef, {
        lastMessage: {
          text: messageData.text,
          senderId: user.uid,
          createdAt: messageData.createdAt
        },
        updatedAt: Date.now()
      });

      setNewMessage("");

      // Clear typing indicator
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      const typingRef = ref(database, `typing/${roomId}/${user.uid}`);
      await set(typingRef, false);
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };
  
  // Handle typing indicator
  const handleTyping = () => {
    if (!roomId || !user) return;
    
    setIsTyping(true);
    
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set typing indicator
    const typingRef = ref(database, `typing/${roomId}/${user.uid}`);
    set(typingRef, true);
    
    // Clear typing indicator after 3 seconds of inactivity
    typingTimeoutRef.current = setTimeout(async () => {
      await set(typingRef, false);
      setIsTyping(false);
    }, 3000);
  };
  
  // Delete message
  const deleteMessage = async (messageId: string) => {
    if (!roomId || !user) return;
    
    try {
      const messageRef = ref(database, `messages/${roomId}/${messageId}`);
      // Mark as deleted instead of removing completely
      await update(messageRef, { deleted: true });
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMedia) {
      handleMediaUpload();
    } else {
      sendMessage();
    }
  };

  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = [
      'image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/quicktime',
      // Document file types
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // DOCX
      'application/msword', // DOC
      'text/plain', // TXT
      'application/xml', // XML
      'text/xml', // XML alternative
      'application/vnd.ms-excel', // XLS
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // XLSX
      'application/vnd.ms-powerpoint', // PPT
      'application/vnd.openxmlformats-officedocument.presentationml.presentation' // PPTX
    ];
    
    const maxFileSize = 10 * 1024 * 1024; // 10MB

    if (!validTypes.includes(file.type)) {
      alert('Invalid file type. Please select an image (JPEG, PNG, GIF), video (MP4, MOV), or document (PDF, DOCX, TXT, XML).');
      return;
    }

    if (file.size > maxFileSize) {
      alert('File size exceeds 10MB limit. Please select a smaller file.');
      return;
    }

    setSelectedMedia(file);
    
    // Set media type based on file type
    if (file.type.startsWith('image/')) {
      setMediaType('image');
      if (file.type === 'image/gif') {
        setMediaType('gif');
      }
    } else if (file.type.startsWith('video/')) {
      setMediaType('video');
    } else {
      // Treat all other valid files as documents
      setMediaType('file');
    }

    // Create preview for images/videos, otherwise show file info
    if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setMediaPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      // For documents, we'll show file info instead of preview
      setMediaPreview(null);
    }
  };

  // Handle document upload to Firebase Storage
  const handleDocumentUpload = async (file: File): Promise<{ url: string; name: string; size: number }> => {
    if (!user || !roomId) {
      throw new Error('User not authenticated or room not found');
    }

    // Create a storage reference
    const fileRef = storageRef(storage, `chat-documents/${roomId}/${Date.now()}_${file.name}`);

    // Upload file and monitor progress
    const uploadTask = uploadBytesResumable(fileRef, file);

    // Return a promise that resolves when upload completes
    return new Promise((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          // Update progress
          const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          setUploadProgress(progress);
        },
        (error) => {
          // Handle upload error
          console.error('Upload failed:', error);
          reject(error);
        },
        async () => {
          // Upload completed successfully, get download URL
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve({
              url: downloadURL,
              name: file.name,
              size: file.size
            });
          } catch (error) {
            console.error('Error getting download URL:', error);
            reject(error);
          }
        }
      );
    });
  };

  // Handle media upload (modified to support documents)
  const handleMediaUpload = async () => {
    if (!selectedMedia || !roomId || !user || !otherUserId) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // For documents, upload directly to Firebase Storage
      if (mediaType === 'file') {
        const fileInfo = await handleDocumentUpload(selectedMedia);
        await sendDocumentMessage(fileInfo);
        
        // Reset media states
        setSelectedMedia(null);
        setMediaPreview(null);
        setMediaType(null);
        setUploadProgress(0);
        setIsUploading(false);
        
        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }

      // For images/videos, continue using Cloudinary
      // Check if Cloudinary is available
      if (!(window as any).cloudinary) {
        throw new Error('Cloudinary not loaded');
      }

      // Create Cloudinary upload widget
      const widget = (window as any).cloudinary.createUploadWidget(
        {
          cloudName: "debzmeeyp",
          uploadPreset: "Swap_My_Skill",
          folder: "chat-media",
          sources: ["local"],
          multiple: false,
          maxFiles: 1,
          resourceType: mediaType === 'video' ? 'video' : 'image',
          maxFileSize: 10 * 1024 * 1024, // 10MB
          clientAllowedFormats: mediaType === 'video' 
            ? ['mp4', 'mov', 'avi', 'wmv'] 
            : ['jpg', 'jpeg', 'png', 'gif'],
          // Progress callback
          uploadProgress: (progressData: any) => {
            setUploadProgress(Math.round((progressData.loaded * 100) / progressData.total));
          }
        },
        async (error: any, result: any) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            alert("Error uploading media. Please try again.");
            setIsUploading(false);
            return;
          }

          if (result && result.event === "success") {
            // Send media message
            await sendMediaMessage(result.info);
            // Reset media states
            setSelectedMedia(null);
            setMediaPreview(null);
            setMediaType(null);
            setUploadProgress(0);
            setIsUploading(false);
            
            // Clear file input
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
          } else if (result && result.event === "close") {
            setIsUploading(false);
            // Clear file input
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
          }
        }
      );

      // Open the widget
      widget.open();
    } catch (error) {
      console.error("Error initiating media upload:", error);
      alert("Error initiating media upload. Please try again.");
      setIsUploading(false);
    }
  };

  // Send media message
  const sendMediaMessage = async (mediaInfo: any) => {
    if (!roomId || !user || !otherUserId) return;

    try {
      const messageData: Omit<Message, "messageId"> = {
        roomId,
        senderId: user.uid,
        receiverId: otherUserId,
        text: newMessage.trim() || (mediaType === 'image' || mediaType === 'gif' ? 'Photo' : 
               mediaType === 'video' ? 'Video' : 'Media'),
        createdAt: Date.now(),
        status: "sent",
        mediaType: mediaType || "image",
        mediaUrl: mediaInfo.secure_url,
        mediaThumbnailUrl: mediaInfo.thumbnail_url || mediaInfo.secure_url,
        mediaName: mediaInfo.original_filename,
        mediaSize: mediaInfo.bytes,
        mediaWidth: mediaInfo.width,
        mediaHeight: mediaInfo.height
      };

      // Add message to database
      const newMessageRef = push(ref(database, `messages/${roomId}`));
      await set(newMessageRef, {
        ...messageData,
        messageId: newMessageRef.key
      });

      // Update last message in room
      const roomRef = ref(database, `rooms/${roomId}`);
      await update(roomRef, {
        lastMessage: {
          text: messageData.text,
          senderId: user.uid,
          createdAt: messageData.createdAt
        },
        updatedAt: Date.now()
      });

      setNewMessage("");
      
      // Clear typing indicator
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      const typingRef = ref(database, `typing/${roomId}/${user.uid}`);
      await set(typingRef, false);
    } catch (error) {
      console.error("Error sending media message:", error);
      alert("Error sending media message. Please try again.");
    }
  };

  // Send document message
  const sendDocumentMessage = async (fileInfo: { url: string; name: string; size: number }) => {
    if (!roomId || !user || !otherUserId) return;

    try {
      const messageData: Omit<Message, "messageId"> = {
        roomId,
        senderId: user.uid,
        receiverId: otherUserId,
        text: newMessage.trim() || fileInfo.name,
        createdAt: Date.now(),
        status: "sent",
        mediaType: "file",
        mediaUrl: fileInfo.url,
        mediaName: fileInfo.name,
        mediaSize: fileInfo.size
      };

      // Add message to database
      const newMessageRef = push(ref(database, `messages/${roomId}`));
      await set(newMessageRef, {
        ...messageData,
        messageId: newMessageRef.key
      });

      // Update last message in room
      const roomRef = ref(database, `rooms/${roomId}`);
      await update(roomRef, {
        lastMessage: {
          text: messageData.text,
          senderId: user.uid,
          createdAt: messageData.createdAt
        },
        updatedAt: Date.now()
      });

      setNewMessage("");
      
      // Clear typing indicator
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      const typingRef = ref(database, `typing/${roomId}/${user.uid}`);
      await set(typingRef, false);
    } catch (error) {
      console.error("Error sending document message:", error);
      alert("Error sending document message. Please try again.");
    }
  };

  // Cancel media selection
  const cancelMediaSelection = () => {
    setSelectedMedia(null);
    setMediaPreview(null);
    setMediaType(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Render media message
  const renderMediaMessage = (message: Message) => {
    if (!message.mediaType || !message.mediaUrl) return null;

    switch (message.mediaType) {
      case 'image':
      case 'gif':
        return (
          <motion.div 
            className="mt-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src={message.mediaUrl} 
              alt={message.mediaName || "Image"} 
              className="max-w-xs max-h-64 rounded-lg object-contain cursor-pointer shadow-lg"
              onClick={() => window.open(message.mediaUrl, '_blank')}
            />
            {message.text && message.text !== 'Photo' && (
              <p className="text-sm mt-1">{message.text}</p>
            )}
          </motion.div>
        );
      
      case 'video':
        return (
          <motion.div 
            className="mt-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <video 
              src={message.mediaUrl} 
              controls 
              className="max-w-xs max-h-64 rounded-lg shadow-lg"
            />
            {message.text && message.text !== 'Video' && (
              <p className="text-sm mt-1">{message.text}</p>
            )}
          </motion.div>
        );
      
      case 'file':
        // Document file rendering
        return (
          <motion.div 
            className="mt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div 
              className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors shadow-sm"
              onClick={() => window.open(message.mediaUrl, '_blank')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {message.mediaName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {message.mediaSize ? `${(message.mediaSize / 1024 / 1024).toFixed(2)} MB` : ''}
                </p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            {message.text && message.text !== message.mediaName && (
              <p className="text-sm mt-1">{message.text}</p>
            )}
          </motion.div>
        );
      
      default:
        return (
          <motion.div 
            className="mt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center p-2 bg-gray-100 dark:bg-gray-600 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div>
                <p className="text-sm font-medium">{message.mediaName}</p>
                <p className="text-xs text-gray-500">
                  {message.mediaSize ? `${(message.mediaSize / 1024 / 1024).toFixed(2)} MB` : ''}
                </p>
              </div>
            </div>
            {message.text && message.text !== 'Media' && (
              <p className="text-sm mt-1">{message.text}</p>
            )}
          </motion.div>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
        <motion.div 
          className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        ></motion.div>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
      {/* Cloudinary Script */}
      <Script
        src="https://widget.cloudinary.com/v2.0/global/all.js"
        strategy="afterInteractive"
        onLoad={() => console.log('Cloudinary script loaded')}
        onError={(e) => console.error("Error loading Cloudinary script:", e)}
      />
      
      {/* Notification Popup */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.8, y: -50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Important — Read before chatting</h3>
                <button 
                  onClick={() => setShowNotification(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                <p className="mb-3">If no messages appear, refresh the page and they will load.</p>
                <p className="mb-4">This chat is not secure, so do not share any personal information here. Use another platform (such as WhatsApp) to share sensitive data.</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">(This popup will close automatically in 3 seconds.)</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Chat Header */}
      <motion.div 
        className="border-b border-gray-200 dark:border-gray-800 p-4 flex items-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <button 
          onClick={() => router.push('/dashboard')}
          className="mr-3 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        
        {otherUser?.profileImageUrl ? (
          <motion.img 
            src={otherUser.profileImageUrl} 
            alt={otherUser.displayName} 
            className="w-12 h-12 rounded-full object-cover mr-3 border-2 border-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          />
        ) : (
          <motion.div 
            className="bg-gradient-to-br from-primary to-secondary rounded-full w-12 h-12 flex items-center justify-center mr-3 border-2 border-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          >
            <span className="text-lg font-bold text-primary-foreground">
              {otherUser?.displayName?.charAt(0) || "U"}
            </span>
          </motion.div>
        )}
        
        <div>
          <motion.h2 
            className="font-semibold text-gray-900 dark:text-white text-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {otherUser?.displayName}
          </motion.h2>
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            {otherUser?.isOnline ? (
              <>
                <span className="flex h-3 w-3 mr-2">
                  <span className="animate-ping absolute h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative h-3 w-3 rounded-full bg-green-500"></span>
                </span>
                <span className="text-sm text-green-500 font-medium">Online</span>
              </>
            ) : (
              <span className="text-sm text-gray-500">
                {otherUser?.lastSeen 
                  ? `Last seen ${new Date(otherUser.lastSeen).toLocaleString()}` 
                  : "Offline"}
              </span>
            )}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Messages Container */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-background/50 to-secondary-50/50 dark:from-gray-900/50 dark:to-gray-950/50"
        onScroll={() => {
          // Load older messages when scrolled to top
          if (messagesContainerRef.current && messagesContainerRef.current.scrollTop === 0 && pagination.hasMore) {
            loadOlderMessages();
          }
        }}
      >
        <div className="space-y-6 max-w-4xl mx-auto">
          {loading && messages.length > 0 && (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          )}
          
          <AnimatePresence>
            {Object.entries(groupMessagesByDate()).map(([date, dateMessages]) => (
              <div key={date}>
                <motion.div 
                  className="text-center my-6"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full font-medium">
                    {date}
                  </span>
                </motion.div>
                
                <div className="space-y-4">
                  {dateMessages.map((message) => (
                    <motion.div 
                      key={message.messageId} 
                      className={`flex ${message.senderId === user?.uid ? "justify-end" : "justify-start"}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      layout
                    >
                      <div 
                        className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                          message.senderId === user?.uid
                            ? "bg-gradient-to-br from-primary to-blue-600 text-white rounded-br-none"
                            : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none border border-gray-200 dark:border-gray-700"
                        } ${message.deleted ? "italic text-gray-500 dark:text-gray-400" : ""}`}
                      >
                        {message.deleted ? (
                          <span className="text-sm">This message was deleted</span>
                        ) : (
                          <>
                            {/* Render media message if it exists */}
                            {message.mediaType && message.mediaUrl ? (
                              renderMediaMessage(message)
                            ) : (
                              <motion.p 
                                className="text-sm"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                              >
                                {message.text}
                              </motion.p>
                            )}
                            
                            <div className="flex justify-end mt-1 items-center">
                              <span className="text-xs opacity-80">
                                {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {message.senderId === user?.uid && (
                                <span className="ml-1 text-xs opacity-80">
                                  {message.status === "read" ? "✓✓" : "✓"}
                                </span>
                              )}
                            </div>
                          </>
                        )}
                        
                        {!message.deleted && message.senderId === user?.uid && (
                          <div className="flex justify-end mt-1">
                            <button 
                              onClick={() => deleteMessage(message.messageId)}
                              className="text-xs text-white/80 hover:text-white transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </AnimatePresence>
          
          {otherUserTyping && (
            <motion.div 
              className="flex justify-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 rounded-2xl rounded-bl-none border border-gray-200 dark:border-gray-700">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Typing Indicator */}
      <AnimatePresence>
        {otherUserTyping && (
          <motion.div 
            className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {otherUser?.displayName} is typing...
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Message Input */}
      <motion.form 
        onSubmit={handleSubmit} 
        className="border-t border-gray-200 dark:border-gray-800 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {/* Media preview */}
        <AnimatePresence>
          {mediaPreview && (
            <motion.div 
              className="mb-4 relative"
              ref={mediaPreviewRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 rounded-xl p-3">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium">
                    {selectedMedia?.name} ({selectedMedia ? (selectedMedia.size / 1024 / 1024).toFixed(2) : 0} MB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={cancelMediaSelection}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full p-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Preview image/video or document info */}
              {mediaType === 'image' || mediaType === 'gif' ? (
                <motion.div 
                  className="mt-3 max-w-xs"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <img 
                    src={mediaPreview} 
                    alt="Preview" 
                    className="rounded-xl max-h-40 object-contain border border-gray-200 dark:border-gray-700"
                  />
                </motion.div>
              ) : mediaType === 'video' ? (
                <motion.div 
                  className="mt-3 max-w-xs"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <video 
                    src={mediaPreview} 
                    controls 
                    className="rounded-xl max-h-40 border border-gray-200 dark:border-gray-700"
                  />
                </motion.div>
              ) : mediaType === 'file' ? (
                <motion.div 
                  className="mt-3 max-w-xs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedMedia?.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {(selectedMedia?.size || 0) > 0 ? `${(selectedMedia!.size / 1024 / 1024).toFixed(2)} MB` : ''}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
              
              {/* Upload progress */}
              <AnimatePresence>
                {isUploading && (
                  <motion.div 
                    className="mt-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <motion.div 
                        className="bg-blue-600 h-2 rounded-full" 
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        transition={{ duration: 0.3 }}
                      ></motion.div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Uploading... {uploadProgress}%</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="flex items-center">
          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/jpeg,image/png,image/gif,video/mp4,video/quicktime,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,text/plain,application/xml,text/xml,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            className="hidden"
          />
          
          {/* Attachment button */}
          <motion.button
            type="button"
            onClick={triggerFileInput}
            disabled={isUploading}
            className="mr-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 disabled:opacity-50 rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </motion.button>
          
          {/* Text input */}
          <input
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            placeholder={selectedMedia ? "Add a caption..." : "Type a message..."}
            className="flex-1 border border-gray-300 dark:border-gray-700 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
            disabled={isUploading}
          />
          
          {/* Send button */}
          <motion.button
            type="submit"
            disabled={(!newMessage.trim() && !selectedMedia) || isUploading}
            className="ml-2 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full p-3 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isUploading ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
}