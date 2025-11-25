"use client";

import { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser, updateEmail, updateProfile } from "firebase/auth";
import { ref, get, set } from "firebase/database";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
import { v2 as cloudinary } from "cloudinary";
import { DashboardNavbar } from "@/components/DashboardNavbar";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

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
}

export default function ProfileClient() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});
  const [imageUploading, setImageUploading] = useState(false);
  const [cloudinaryLoaded, setCloudinaryLoaded] = useState(false);
  const [cloudinaryError, setCloudinaryError] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{type: "success" | "error" | "info", message: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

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
            // Ensure profileImageUrl is properly set
            const userProfileData = {
              ...userData,
              profileImageUrl: userData.profileImageUrl || ""
            };
            setUserProfile(userProfileData);
            setFormData(userProfileData);
          } else {
            // Default data if user not found in database
            const defaultProfile: UserProfile = {
              uid: currentUser.uid,
              email: currentUser.email || "",
              displayName: currentUser.displayName || "User",
              bio: "",
              skillsOffered: [],
              skillsSeeking: [],
              location: "",
              availability: "",
              profession: "",
              profileImageUrl: currentUser.photoURL || "", // Use photoURL from Firebase Auth if available
              createdAt: new Date().toISOString(),
              lastUpdated: new Date().toISOString()
            };
            setUserProfile(defaultProfile);
            setFormData(defaultProfile);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        // Redirect to auth if not logged in
        router.push("/auth");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const showSaveStatus = (type: "success" | "error" | "info", message: string) => {
    setSaveStatus({ type, message });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Check if Cloudinary script is loaded
    if (!cloudinaryLoaded || cloudinaryError) {
      console.error("Cloudinary script not loaded or encountered an error");
      showSaveStatus("error", "Image upload service is not available. Please try again later.");
      return;
    }

    // Check if Cloudinary is available
    if (!(window as any).cloudinary) {
      console.error("Cloudinary not loaded");
      showSaveStatus("error", "Image upload service temporarily unavailable. Please try again.");
      return;
    }

    setImageUploading(true);
    
    try {
      // Create Cloudinary upload widget
      const widget = (window as any).cloudinary.createUploadWidget(
        {
          cloudName: "debzmeeyp",
          uploadPreset: "Swap_My_Skill",
          folder: "profile-images",
          sources: ["local", "url"],
          multiple: false,
          maxFiles: 1,
          cropping: true,
          croppingAspectRatio: 1,
          showSkipCropButton: false,
          croppingShowDimensions: true,
        },
        (error: any, result: any) => {
          // Log detailed error information
          if (error) {
            console.error("Cloudinary upload error:", {
              error: error,
              message: error.message || "Unknown error",
              code: error.code || "N/A",
              name: error.name || "N/A"
            });
            
            // Specific handling for upload preset errors
            if (error.message && error.message.includes("Upload preset")) {
              console.error("Upload preset configuration error. Please check that 'Swap_My_Skill' is configured as an unsigned upload preset in your Cloudinary account with the correct settings.");
              showSaveStatus("error", "Upload configuration error. Please contact support.");
            } else {
              showSaveStatus("error", "Error uploading image. Please try again.");
            }
            
            setImageUploading(false);
            return;
          }
          
          // Log detailed result information
          console.log("Cloudinary upload result:", result);
          
          if (result && result.event === "success") {
            const imageUrl = result.info.secure_url;
            setFormData(prev => ({ ...prev, profileImageUrl: imageUrl }));
            
            // Automatically save the profile with the new image URL
            if (user) {
              // Update Firebase Authentication user data
              updateProfile(user, { 
                photoURL: imageUrl 
              }).then(() => {
                // Update user profile in Realtime Database
                const userRef = ref(database, `users/${user.uid}`);
                const updatedProfile = {
                  ...(userProfile || {}),
                  ...formData,
                  profileImageUrl: imageUrl,
                  uid: user.uid,
                  email: formData.email || user.email,
                  displayName: formData.displayName || user.displayName,
                  lastUpdated: new Date().toISOString()
                };
                
                return set(userRef, updatedProfile);
              }).then(() => {
                setUserProfile(prev => ({
                  ...(prev || {}),
                  ...formData,
                  profileImageUrl: imageUrl
                } as UserProfile));
                showSaveStatus("success", "Profile image updated successfully!");
              }).catch((saveError) => {
                console.error("Error saving profile image to Firebase:", saveError);
                showSaveStatus("error", "Image uploaded but failed to save to profile. Please try saving manually.");
              }).finally(() => {
                setImageUploading(false);
              });
            } else {
              setImageUploading(false);
            }
          } else if (result && result.event === "close") {
            // Widget was closed without uploading
            setImageUploading(false);
          } else if (result && result.event === "abort") {
            // Upload was aborted
            setImageUploading(false);
          } else if (result && result.event) {
            // Handle other events
            console.log("Cloudinary widget event:", result.event);
          }
        }
      );
      
      widget.open();
    } catch (error) {
      console.error("Error uploading image:", error);
      setImageUploading(false);
      showSaveStatus("error", "Error uploading image. Please try again.");
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      // Update Firebase Authentication user data
      if (formData.displayName !== user.displayName) {
        await updateProfile(user, { displayName: formData.displayName || null });
      }
      
      if (formData.email !== user.email) {
        await updateEmail(user, formData.email || "");
      }

      // Update user profile in Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      const updatedProfile = {
        ...formData,
        uid: user.uid,
        email: formData.email || user.email,
        displayName: formData.displayName || user.displayName,
        lastUpdated: new Date().toISOString()
      };
      
      await set(userRef, updatedProfile);
      
      setUserProfile(updatedProfile as UserProfile);
      setIsEditing(false);
      showSaveStatus("success", "Profile saved successfully!");
    } catch (error: any) {
      console.error("Error saving profile:", error);
      showSaveStatus("error", `Error saving profile: ${error.message || "Please try again"}`);
    }
  };

  const handleCancel = () => {
    setFormData(userProfile || {});
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
        <DashboardNavbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  // Initialize Cloudinary
  const cld = new Cloudinary({ cloud: { cloudName: 'debzmeeyp' } });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary-50 dark:from-background dark:to-secondary-950">
      <Script
        src="https://widget.cloudinary.com/v2.0/global/all.js"
        strategy="afterInteractive"
        onLoad={() => setCloudinaryLoaded(true)}
        onError={(e) => {
          console.error("Error loading Cloudinary script:", e);
          setCloudinaryError(true);
          setCloudinaryLoaded(false);
        }}
      />
      <DashboardNavbar />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Save Status Notification */}
        {saveStatus && (
          <motion.div 
            className={`mb-6 p-4 rounded-xl ${
              saveStatus.type === "success" 
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200" 
                : saveStatus.type === "error" 
                  ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200"
                  : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
            }`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {saveStatus.message}
          </motion.div>
        )}
        
        <motion.div 
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Profile</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage your personal information and preferences
              </p>
            </div>
            
            <div className="flex space-x-3">
              {!isEditing ? (
                <motion.button
                  onClick={() => setIsEditing(true)}
                  className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Edit Profile
                </motion.button>
              ) : (
                <>
                  <motion.button
                    onClick={handleCancel}
                    className="px-5 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    onClick={handleSave}
                    className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Save Changes
                  </motion.button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Image Section */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center">
                    <div className="relative group">
                      {formData?.profileImageUrl ? (
                        <motion.img 
                          src={formData.profileImageUrl} 
                          alt="Profile" 
                          className="rounded-2xl w-48 h-48 object-cover border-4 border-white dark:border-gray-800 shadow-xl"
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      ) : (
                        <motion.div 
                          className="bg-gradient-to-br from-primary to-secondary rounded-2xl w-48 h-48 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl"
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <span className="text-6xl font-bold text-primary-foreground">
                            {formData?.displayName?.charAt(0) || "U"}
                          </span>
                        </motion.div>
                      )}
                      
                      {isEditing && (
                        <motion.button
                          onClick={triggerFileInput}
                          disabled={imageUploading || !cloudinaryLoaded || cloudinaryError}
                          className="absolute bottom-2 right-2 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-2 border-white dark:border-gray-800"
                          aria-label="Change profile picture"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {imageUploading ? (
                            <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-primary"></div>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          )}
                        </motion.button>
                      )}
                    </div>
                    
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    
                    {isEditing && (
                      <div className="mt-4 text-center">
                        {!cloudinaryLoaded && !cloudinaryError && (
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Initializing image upload service...
                          </p>
                        )}
                        {cloudinaryError && (
                          <p className="text-sm text-red-500 dark:text-red-400">
                            Image upload service unavailable. Please refresh the page.
                          </p>
                        )}
                        {cloudinaryLoaded && !cloudinaryError && (
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Click the camera icon to upload a new profile picture
                          </p>
                        )}
                      </div>
                    )}
                    
                    <div className="mt-6 text-center">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {userProfile?.displayName}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {userProfile?.profession || "Profession not set"}
                      </p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
                        Member since {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString() : "Unknown"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Profile Information Section */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Personal Information
                  </CardTitle>
                  <CardDescription>
                    {isEditing 
                      ? "Update your personal details below" 
                      : "Your personal information is displayed below"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      {isEditing ? (
                        <Input
                          type="text"
                          id="displayName"
                          name="displayName"
                          value={formData?.displayName || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl">
                          {userProfile?.displayName}
                        </p>
                      )}
                    </div>
                    
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      {isEditing ? (
                        <Input
                          type="email"
                          id="email"
                          name="email"
                          value={formData?.email || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl">
                          {userProfile?.email}
                        </p>
                      )}
                    </div>
                    
                    {/* Profession */}
                    <div>
                      <label htmlFor="profession" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Profession
                      </label>
                      {isEditing ? (
                        <Input
                          type="text"
                          id="profession"
                          name="profession"
                          value={formData?.profession || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl">
                          {userProfile?.profession || "Not specified"}
                        </p>
                      )}
                    </div>
                    
                    {/* Location */}
                    <div>
                      <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Location
                      </label>
                      {isEditing ? (
                        <Input
                          type="text"
                          id="location"
                          name="location"
                          value={formData?.location || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl">
                          {userProfile?.location || "Not specified"}
                        </p>
                      )}
                    </div>
                    
                    {/* Bio */}
                    <div>
                      <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bio
                      </label>
                      {isEditing ? (
                        <Textarea
                          id="bio"
                          name="bio"
                          rows={4}
                          value={formData?.bio || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl min-h-[100px]">
                          {userProfile?.bio || "No bio provided"}
                        </p>
                      )}
                    </div>
                    
                    {/* Availability */}
                    <div>
                      <label htmlFor="availability" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Availability
                      </label>
                      {isEditing ? (
                        <Input
                          type="text"
                          id="availability"
                          name="availability"
                          value={formData?.availability || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      ) : (
                        <p className="text-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50 px-4 py-3 rounded-xl">
                          {userProfile?.availability || "Not specified"}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}