"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardNavbar } from "@/components/DashboardNavbar";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { ref, get, onValue, set, remove } from "firebase/database";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
import { Search, MessageCircle, Heart, Users, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";

interface UserData {
  displayName: string;
  email: string;
  profession: string;
  profileImageUrl: string;
}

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
  lastSeen?: number;
  isOnline?: boolean;
}

export default function DashboardClient() {
  const router = useRouter();

  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [likedDevelopers, setLikedDevelopers] = useState<UserProfile[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        // Fetch user data from Firebase Realtime Database
        try {
          const userRef = ref(database, `users/${currentUser.uid}`);
          const snapshot = await get(userRef);
          
          if (snapshot.exists()) {
            const userData = snapshot.val();
            setUserData({
              displayName: userData.displayName || currentUser.displayName || "User",
              email: userData.email || currentUser.email || "",
              profession: userData.profession || "Profession not set",
              profileImageUrl: userData.profileImageUrl || ""
            });
          } else {
            // Default data if user not found in database
            setUserData({
              displayName: currentUser.displayName || "User",
              email: currentUser.email || "",
              profession: "Profession not set",
              profileImageUrl: ""
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          // Default data if error occurs
          setUserData({
            displayName: currentUser.displayName || "User",
            email: currentUser.email || "",
            profession: "Profession not set",
            profileImageUrl: ""
          });
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Fetch all users from Firebase
  useEffect(() => {
    const usersRef = ref(database, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const usersData = snapshot.val();
      if (usersData) {
        const usersList: UserProfile[] = Object.keys(usersData).map(uid => ({
          uid,
          ...usersData[uid]
        }));
        
        // Sort users: online first, then by last seen (descending)
        const sortedUsers = usersList.sort((a, b) => {
          // If both users have online status, prioritize online users
          if (a.isOnline && !b.isOnline) return -1;
          if (!a.isOnline && b.isOnline) return 1;
          
          // If both are online or both are offline, sort by lastSeen (descending)
          const aLastSeen = a.lastSeen || 0;
          const bLastSeen = b.lastSeen || 0;
          return bLastSeen - aLastSeen;
        });
        
        setAllUsers(sortedUsers);
        setFilteredUsers(sortedUsers);
      }
    });

    return () => unsubscribe();
  }, []);

  // Fetch liked developers from Firebase
  useEffect(() => {
    if (!user) return;

    const likedDevelopersRef = ref(database, `users/${user.uid}/likedDevelopers`);
    const unsubscribe = onValue(likedDevelopersRef, (snapshot) => {
      const likedData = snapshot.val();
      if (likedData) {
        const likedList: UserProfile[] = Object.keys(likedData).map(uid => ({
          uid,
          ...likedData[uid]
        }));
        setLikedDevelopers(likedList);
      } else {
        setLikedDevelopers([]);
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Filter users based on search query and active tab
  useEffect(() => {
    let filtered = allUsers;
    
    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(user => {
        const query = searchQuery.toLowerCase();
        return (
          (user.displayName && user.displayName.toLowerCase().includes(query)) ||
          (user.profession && user.profession.toLowerCase().includes(query)) ||
          (user.location && user.location.toLowerCase().includes(query)) ||
          (user.skillsOffered && user.skillsOffered.some(skill => skill.toLowerCase().includes(query))) ||
          (user.skillsSeeking && user.skillsSeeking.some(skill => skill.toLowerCase().includes(query)))
        );
      });
    }
    
    // Apply tab filter
    if (activeTab === "liked" && likedDevelopers.length > 0) {
      const likedIds = likedDevelopers.map(dev => dev.uid);
      filtered = filtered.filter(user => likedIds.includes(user.uid));
    }
    
    setFilteredUsers(filtered);
  }, [searchQuery, activeTab, allUsers, likedDevelopers]);

  // Function to like a developer
  const handleLikeDeveloper = async (developer: UserProfile) => {
    if (!user) return;

    try {
      // Save the complete profile data of the liked developer
      const likedDeveloperRef = ref(database, `users/${user.uid}/likedDevelopers/${developer.uid}`);
      await set(likedDeveloperRef, developer);
    } catch (error) {
      console.error("Error liking developer:", error);
    }
  };

  // Function to unlike a developer
  const handleUnlikeDeveloper = async (developerId: string) => {
    if (!user) return;

    try {
      // Remove the developer from liked developers
      const likedDeveloperRef = ref(database, `users/${user.uid}/likedDevelopers/${developerId}`);
      await remove(likedDeveloperRef);
    } catch (error) {
      console.error("Error unliking developer:", error);
    }
  };

  // Check if a developer is liked
  const isDeveloperLiked = (developerId: string) => {
    return likedDevelopers.some(dev => dev.uid === developerId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
        <DashboardNavbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  // Initialize Cloudinary
  const cld = new Cloudinary({ cloud: { cloudName: 'debzmeeyp' } });

  // Function to render a user card
  const renderUserCard = (user: UserProfile, isLikedSection: boolean = false) => (
    <motion.div 
      key={user.uid} 
      className="rounded-2xl shadow-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 bg-card cursor-pointer"
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={() => router.push(`/chat?userId=${user.uid}`)}
    >
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* User Avatar */}
          <div className="flex-shrink-0 relative">
            {user.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt={user.displayName} 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary shadow-md"
              />
            ) : (
              <div className="bg-gradient-to-br from-primary to-secondary rounded-full w-16 h-16 flex items-center justify-center border-2 border-primary shadow-md">
                <span className="text-xl font-bold text-primary-foreground">
                  {user.displayName?.charAt(0) || "U"}
                </span>
              </div>
            )}
            {/* Online Status Indicator */}
            {user.isOnline && (
              <span className="absolute bottom-0 right-0 block h-4 w-4 rounded-full bg-success ring-2 ring-white dark:ring-gray-900">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
              </span>
            )}
          </div>
          
          {/* User Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground truncate font-roboto-flex">
                {user.displayName}
              </h3>
            </div>
            
            <p className="text-muted-foreground text-sm mt-1 font-inter">
              {user.profession || "Profession not set"}
            </p>
            
            {user.location && (
              <p className="text-muted-foreground text-sm mt-1 font-inter flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {user.location}
              </p>
            )}
            
            {/* Skills */}
            {user.skillsOffered && user.skillsOffered.length > 0 && (
              <div className="mt-3">
                <p className="text-xs text-muted-foreground font-inter uppercase tracking-wide">Skills Offered:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {user.skillsOffered.slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="rounded-full px-2 py-1 text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {user.skillsOffered.length > 3 && (
                    <Badge variant="outline" className="rounded-full px-2 py-1 text-xs">
                      +{user.skillsOffered.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="mt-6 flex justify-between items-center">
          {/* Chat Button */}
          <Button 
            variant="outline"
            size="sm"
            className="rounded-full px-4 py-2"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/chat?userId=${user.uid}`);
            }}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Message
          </Button>
          
          {/* Like/Unlike Button */}
          <Button 
            variant={isDeveloperLiked(user.uid) ? "destructive" : "ghost"}
            size="sm"
            className="rounded-full px-4 py-2"
            onClick={(e) => {
              e.stopPropagation();
              if (isDeveloperLiked(user.uid)) {
                handleUnlikeDeveloper(user.uid);
              } else {
                handleLikeDeveloper(user);
              }
            }}
          >
            {isDeveloperLiked(user.uid) ? (
              <>
                <Heart className="h-4 w-4 mr-2 fill-current" />
                Liked
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Like
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
      <DashboardNavbar />
      
      {/* Hero Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="rounded-3xl shadow-xl p-6 md:p-8 bg-gradient-to-r from-primary to-secondary border border-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Profile Image */}
              <motion.div 
                className="flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {userData?.profileImageUrl ? (
                  <img 
                    src={userData.profileImageUrl} 
                    alt="Profile" 
                    className="rounded-full w-24 h-24 object-cover border-4 border-white shadow-lg" 
                  />
                ) : (
                  <div className="bg-gradient-to-br from-primary to-secondary rounded-full w-24 h-24 flex items-center justify-center border-4 border-white shadow-lg">
                    <span className="text-4xl font-bold text-primary-foreground">
                      {userData?.displayName?.charAt(0) || "U"}
                    </span>
                  </div>
                )}
              </motion.div>
              
              {/* User Info */}
              <div className="text-center md:text-left flex-1">
                <motion.h1 
                  className="text-3xl md:text-4xl font-bold text-primary-foreground font-roboto-flex"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Welcome back, {userData?.displayName}
                </motion.h1>
                <motion.p 
                  className="text-primary-foreground/80 mt-2 font-inter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {userData?.email}
                </motion.p>
                <motion.p 
                  className="text-primary-foreground mt-1 font-inter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {userData?.profession}
                </motion.p>
                
                <motion.div 
                  className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button 
                    variant="secondary" 
                    className="rounded-full px-6 py-2 font-semibold"
                    onClick={() => router.push('/profile')}
                  >
                    View Profile
                  </Button>
                  <Button 
                    variant="outline" 
                    className="rounded-full px-6 py-2 font-semibold text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
                    onClick={() => router.push('/settings')}
                  >
                    Settings
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-primary/10 p-3 mr-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold">{allUsers.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-primary/10 p-3 mr-4">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Liked Developers</p>
                    <p className="text-2xl font-bold">{likedDevelopers.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-primary/10 p-3 mr-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Online Now</p>
                    <p className="text-2xl font-bold">
                      {allUsers.filter(u => u.isOnline).length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Main Section with Search and User List */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search developers by name, profession, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-3 py-4 rounded-2xl shadow-md focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </motion.div>
        
        {/* Tabs */}
        <motion.div 
          className="flex mb-6 border-b border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <button
            className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${
              activeTab === "all"
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("all")}
          >
            All Developers
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${
              activeTab === "liked"
                ? "text-primary border-b-2 border-primary bg-primary/5"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("liked")}
            disabled={likedDevelopers.length === 0}
          >
            Liked ({likedDevelopers.length})
          </button>
        </motion.div>

        {/* Users List */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <AnimatePresence>
            {filteredUsers.map(user => (
              <motion.div
                key={user.uid}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                {renderUserCard(user, activeTab === "liked")}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredUsers.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No developers found</h3>
            <p className="text-muted-foreground">
              {searchQuery ? "No users match your search criteria." : "No users found."}
            </p>
          </motion.div>
        )}
      </main>
    </div>
  );
}