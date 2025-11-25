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
            setUserProfile(userData);
            setFormData(userData);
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
              profileImageUrl: "",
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Check if Cloudinary script is loaded
    if (!cloudinaryLoaded || cloudinaryError) {
      console.error("Cloudinary script not loaded or encountered an error");
      alert("Image upload service is not available. Please try again later.");
      return;
    }

    // Check if Cloudinary is available
    if (!(window as any).cloudinary) {
      console.error("Cloudinary not loaded");
      alert("Image upload service is temporarily unavailable. Please try again.");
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
              alert("Upload configuration error. Please contact support.");
            } else {
              alert("Error uploading image. Please try again.");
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
                alert("Profile image updated successfully!");
              }).catch((saveError) => {
                console.error("Error saving profile image to Firebase:", saveError);
                alert("Image uploaded but failed to save to profile. Please try saving manually.");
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
      alert("Error uploading image. Please try again.");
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
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  const handleCancel = () => {
    setFormData(userProfile || {});
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <DashboardNavbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  // Initialize Cloudinary
  const cld = new Cloudinary({ cloud: { cloudName: 'debzmeeyp' } });

  return (
    <div className="min-h-screen bg-white dark:bg-black">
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
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Profile</h1>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Edit Profile
              </button>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Profile Image Section */}
            <div className="md:col-span-1">
              <div className="flex flex-col items-center">
                <div className="relative">
                  {formData?.profileImageUrl ? (
                    (() => {
                      // Extract the public ID from the Cloudinary URL
                      // Cloudinary URLs are typically in the format: 
                      // https://res.cloudinary.com/[cloud-name]/image/upload/[version]/[folder]/[public-id].[extension]
                      const url = formData.profileImageUrl;
                      const urlParts = url.split('/');
                      const publicIdWithExtension = urlParts[urlParts.length - 1];
                      const publicId = publicIdWithExtension.split('.')[0];
                      
                      const img = cld
                        .image(publicId)
                        .format('auto')
                        .quality('auto')
                        .resize(auto().gravity(autoGravity()).width(200).height(200));
                      
                      return <AdvancedImage cldImg={img} className="rounded-full w-48 h-48 object-cover border-4 border-white dark:border-gray-800 shadow" />;
                    })()
                  ) : (
                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full w-48 h-48 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow">
                      <span className="text-6xl font-bold text-gray-500 dark:text-gray-400">
                        {formData?.displayName?.charAt(0) || "U"}
                      </span>
                    </div>
                  )}
                  
                  {isEditing && (
                    <button
                      onClick={triggerFileInput}
                      disabled={imageUploading || !cloudinaryLoaded || cloudinaryError}
                      className="absolute bottom-2 right-2 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Change profile picture"
                    >
                      {imageUploading ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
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
                  <div className="mt-3 text-center">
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
              </div>
            </div>
            
            {/* Profile Information Section */}
            <div className="md:col-span-2">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="displayName"
                      name="displayName"
                      value={formData?.displayName || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.displayName}
                    </p>
                  )}
                </div>
                
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData?.email || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.email}
                    </p>
                  )}
                </div>
                
                {/* Profession */}
                <div>
                  <label htmlFor="profession" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Profession
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="profession"
                      name="profession"
                      value={formData?.profession || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.profession || "Not specified"}
                    </p>
                  )}
                </div>
                
                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData?.location || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.location || "Not specified"}
                    </p>
                  )}
                </div>
                
                {/* Bio */}
                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      id="bio"
                      name="bio"
                      rows={4}
                      value={formData?.bio || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.bio || "No bio provided"}
                    </p>
                  )}
                </div>
                
                {/* Availability */}
                <div>
                  <label htmlFor="availability" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Availability
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      id="availability"
                      name="availability"
                      value={formData?.availability || ""}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-lg text-gray-900 dark:text-white">
                      {userProfile?.availability || "Not specified"}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}