"use client";

import { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { auth, database } from "@/lib/firebase";
import { 
  onAuthStateChanged, 
  User as FirebaseUser, 
  updateEmail, 
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider
} from "firebase/auth";
import { ref, get, set, update } from "firebase/database";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
import { DashboardNavbar } from "@/components/DashboardNavbar";
import { useUser } from "@/contexts/UserContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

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

export default function SettingsClient() {
  const { user: authUser, userProfile: contextUserProfile, loading: contextLoading } = useUser();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("account");
  const [formData, setFormData] = useState<Partial<UserProfile>>({});
  const [settingsData, setSettingsData] = useState({
    notifications: {
      emailNotifications: true,
      inAppAlerts: true,
      messageNotifications: true
    },
    privacy: {
      profileVisibility: "public" as "public" | "private" | "friends",
      dataSharing: false,
      showEmail: true
    }
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [imageUploading, setImageUploading] = useState(false);
  const [cloudinaryLoaded, setCloudinaryLoaded] = useState(false);
  const [cloudinaryError, setCloudinaryError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{type: "success" | "error" | "info", message: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Initialize user data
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
            const userProfileData: UserProfile = {
              ...userData,
              profileImageUrl: userData.profileImageUrl || "",
              notifications: userData.notifications || {
                emailNotifications: true,
                inAppAlerts: true,
                messageNotifications: true
              },
              privacy: userData.privacy || {
                profileVisibility: "public",
                dataSharing: false,
                showEmail: true
              }
            };
            
            setUserProfile(userProfileData);
            setFormData({
              displayName: userProfileData.displayName,
              email: userProfileData.email,
              bio: userProfileData.bio,
              profession: userProfileData.profession,
              location: userProfileData.location,
              availability: userProfileData.availability,
              profileImageUrl: userProfileData.profileImageUrl
            });
            
            // Set settings data with proper fallbacks
            setSettingsData({
              notifications: userProfileData.notifications || {
                emailNotifications: true,
                inAppAlerts: true,
                messageNotifications: true
              },
              privacy: userProfileData.privacy || {
                profileVisibility: "public",
                dataSharing: false,
                showEmail: true
              }
            });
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
              profileImageUrl: currentUser.photoURL || "",
              createdAt: new Date().toISOString(),
              lastUpdated: new Date().toISOString(),
              notifications: {
                emailNotifications: true,
                inAppAlerts: true,
                messageNotifications: true
              },
              privacy: {
                profileVisibility: "public",
                dataSharing: false,
                showEmail: true
              }
            };
            
            setUserProfile(defaultProfile);
            setFormData({
              displayName: defaultProfile.displayName,
              email: defaultProfile.email,
              bio: defaultProfile.bio,
              profession: defaultProfile.profession,
              location: defaultProfile.location,
              availability: defaultProfile.availability,
              profileImageUrl: defaultProfile.profileImageUrl
            });
            
            // Set settings data with defaults
            setSettingsData({
              notifications: {
                emailNotifications: true,
                inAppAlerts: true,
                messageNotifications: true
              },
              privacy: {
                profileVisibility: "public",
                dataSharing: false,
                showEmail: true
              }
            });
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

  const handleSettingsChange = (section: string, field: string, value: any) => {
    setSettingsData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Check if Cloudinary script is loaded
    if (!cloudinaryLoaded || cloudinaryError) {
      showSaveStatus("error", "Image upload service is not available. Please try again later.");
      return;
    }

    // Check if Cloudinary is available
    if (!(window as any).cloudinary) {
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
        async (error: any, result: any) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            showSaveStatus("error", "Error uploading image. Please try again.");
            setImageUploading(false);
            return;
          }
          
          if (result && result.event === "success") {
            const imageUrl = result.info.secure_url;
            setFormData(prev => ({ ...prev, profileImageUrl: imageUrl }));
            showSaveStatus("success", "Profile image updated successfully!");
            setImageUploading(false);
          } else if (result && (result.event === "close" || result.event === "abort")) {
            setImageUploading(false);
          }
        }
      );
      
      widget.open();
    } catch (error) {
      console.error("Error uploading image:", error);
      showSaveStatus("error", "Error uploading image. Please try again.");
      setImageUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const showSaveStatus = (type: "success" | "error" | "info", message: string) => {
    setSaveStatus({ type, message });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    setSaving(true);
    
    try {
      // Update Firebase Authentication user data
      // Note: Email updates require reauthentication which is handled separately
      if (formData.displayName !== userProfile?.displayName) {
        await updateProfileInAuth(user, { displayName: formData.displayName || null });
      }

      // Update user profile in Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      const updatedProfile = {
        ...(userProfile || {}),
        ...formData,
        uid: user.uid,
        email: formData.email || user.email,
        displayName: formData.displayName || user.displayName,
        lastUpdated: new Date().toISOString(),
        notifications: settingsData.notifications,
        privacy: settingsData.privacy
      };
      
      await set(userRef, updatedProfile);
      
      setUserProfile(updatedProfile as UserProfile);
      showSaveStatus("success", "Profile saved successfully!");
    } catch (error: any) {
      console.error("Error saving profile:", error);
      showSaveStatus("error", `Error saving profile: ${error.message || "Please try again"}`);
    } finally {
      setSaving(false);
    }
  };

  const updateProfileInAuth = async (user: FirebaseUser, updates: { displayName?: string | null }) => {
    // This is a simplified version - in a real app, you'd use the Firebase updateProfile function
    // For now, we'll just update in the database
    return Promise.resolve();
  };

  const handleChangeEmail = async () => {
    if (!user || !formData.email) return;
    
    if (!passwordData.currentPassword) {
      showSaveStatus("error", "Please enter your current password to change email");
      return;
    }

    setSaving(true);
    
    try {
      // Reauthenticate user
      const credential = EmailAuthProvider.credential(
        user.email || "",
        passwordData.currentPassword
      );
      await reauthenticateWithCredential(user, credential);
      
      // Update email
      await updateEmail(user, formData.email);
      
      // Update in database
      const userRef = ref(database, `users/${user.uid}`);
      await update(userRef, { email: formData.email });
      
      showSaveStatus("success", "Email updated successfully!");
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      console.error("Error updating email:", error);
      showSaveStatus("error", `Error updating email: ${error.message || "Please try again"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!user) return;
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showSaveStatus("error", "New passwords do not match");
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      showSaveStatus("error", "Password must be at least 6 characters");
      return;
    }
    
    if (!passwordData.currentPassword) {
      showSaveStatus("error", "Please enter your current password");
      return;
    }

    setSaving(true);
    
    try {
      // Reauthenticate user
      const credential = EmailAuthProvider.credential(
        user.email || "",
        passwordData.currentPassword
      );
      await reauthenticateWithCredential(user, credential);
      
      // Update password
      await updatePassword(user, passwordData.newPassword);
      
      showSaveStatus("success", "Password updated successfully!");
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      console.error("Error updating password:", error);
      showSaveStatus("error", `Error updating password: ${error.message || "Please try again"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(userProfile || {});
    if (userProfile) {
      setSettingsData({
        notifications: userProfile.notifications || {
          emailNotifications: true,
          inAppAlerts: true,
          messageNotifications: true
        },
        privacy: userProfile.privacy || {
          profileVisibility: "public",
          dataSharing: false,
          showEmail: true
        }
      });
    }
  };

  if (contextLoading || loading) {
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
        <motion.div 
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your account settings and preferences
            </p>
          </div>
          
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
          
          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-800 mb-8">
            <nav className="-mb-px flex space-x-8 overflow-x-auto pb-2">
              {[
                { id: "account", label: "Account" },
                { id: "notifications", label: "Notifications" },
                { id: "privacy", label: "Privacy" },
                { id: "personal", label: "Personal Info" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-3 px-1 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-primary text-primary dark:text-primary"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          {/* Tab Content */}
          <div className="mt-6">
            {/* Account Management Tab */}
            {activeTab === "account" && (
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      Account Management
                    </CardTitle>
                    <CardDescription>
                      Update your account information and security settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {/* Profile Image */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Profile Picture
                      </label>
                      <div className="flex items-center space-x-6">
                        <div className="relative">
                          {formData?.profileImageUrl ? (
                            <img 
                              src={formData.profileImageUrl} 
                              alt="Profile" 
                              className="rounded-2xl w-24 h-24 object-cover border-4 border-white dark:border-gray-800 shadow-lg"
                            />
                          ) : (
                            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl w-24 h-24 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-lg">
                              <span className="text-3xl font-bold text-primary-foreground">
                                {formData?.displayName?.charAt(0) || "U"}
                              </span>
                            </div>
                          )}
                          <button
                            onClick={triggerFileInput}
                            disabled={imageUploading || !cloudinaryLoaded || cloudinaryError}
                            className="absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-2 border-white dark:border-gray-800"
                            aria-label="Change profile picture"
                          >
                            {imageUploading ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary"></div>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            )}
                          </button>
                        </div>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          accept="image/*"
                          className="hidden"
                        />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            JPG, GIF or PNG. Max size of 5MB
                          </p>
                          {(cloudinaryError || !cloudinaryLoaded) && (
                            <p className="text-sm text-red-500 dark:text-red-400 mt-1">
                              Image upload service unavailable
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Email Update */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <Input
                          type="email"
                          id="email"
                          name="email"
                          value={formData?.email || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="currentPasswordEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Current Password
                        </label>
                        <Input
                          type="password"
                          id="currentPasswordEmail"
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button
                        onClick={handleChangeEmail}
                        disabled={saving}
                        className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md"
                      >
                        {saving ? "Updating..." : "Update Email"}
                      </Button>
                    </div>
                    
                    {/* Password Change */}
                    <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Change Password</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Current Password
                          </label>
                          <Input
                            type="password"
                            id="currentPassword"
                            name="currentPassword"
                            value={passwordData.currentPassword}
                            onChange={handlePasswordChange}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                          />
                        </div>
                        <div></div>
                        <div>
                          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            New Password
                          </label>
                          <Input
                            type="password"
                            id="newPassword"
                            name="newPassword"
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Confirm New Password
                          </label>
                          <Input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end mt-6">
                        <Button
                          onClick={handleChangePassword}
                          disabled={saving}
                          className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md"
                        >
                          {saving ? "Updating..." : "Update Password"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>
                      Choose how you want to be notified
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Receive email notifications for important updates</p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={settingsData.notifications.emailNotifications}
                          onChange={(e) => handleSettingsChange("notifications", "emailNotifications", e.target.checked)}
                        />
                        <div 
                          className={`block w-12 h-6 rounded-full transition-colors ${
                            settingsData.notifications.emailNotifications 
                              ? "bg-primary" 
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        ></div>
                        <div 
                          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                            settingsData.notifications.emailNotifications 
                              ? "transform translate-x-6" 
                              : ""
                          }`}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">In-App Alerts</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Show notifications within the application</p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={settingsData.notifications.inAppAlerts}
                          onChange={(e) => handleSettingsChange("notifications", "inAppAlerts", e.target.checked)}
                        />
                        <div 
                          className={`block w-12 h-6 rounded-full transition-colors ${
                            settingsData.notifications.inAppAlerts 
                              ? "bg-primary" 
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        ></div>
                        <div 
                          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                            settingsData.notifications.inAppAlerts 
                              ? "transform translate-x-6" 
                              : ""
                          }`}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Message Notifications</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when you receive new messages</p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={settingsData.notifications.messageNotifications}
                          onChange={(e) => handleSettingsChange("notifications", "messageNotifications", e.target.checked)}
                        />
                        <div 
                          className={`block w-12 h-6 rounded-full transition-colors ${
                            settingsData.notifications.messageNotifications 
                              ? "bg-primary" 
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        ></div>
                        <div 
                          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                            settingsData.notifications.messageNotifications 
                              ? "transform translate-x-6" 
                              : ""
                          }`}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      Privacy Controls
                    </CardTitle>
                    <CardDescription>
                      Manage your privacy settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Profile Visibility</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Control who can see your profile</p>
                      
                      <div className="space-y-3">
                        {[
                          { value: "public", label: "Public", description: "Anyone can see your profile" },
                          { value: "private", label: "Private", description: "Only you can see your profile" }
                        ].map((option) => (
                          <div key={option.value} className="flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <input
                              id={`visibility-${option.value}`}
                              name="profileVisibility"
                              type="radio"
                              checked={settingsData.privacy.profileVisibility === option.value}
                              onChange={() => handleSettingsChange("privacy", "profileVisibility", option.value)}
                              className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                            />
                            <label htmlFor={`visibility-${option.value}`} className="ml-3 block">
                              <span className="block text-sm font-medium text-gray-900 dark:text-white">{option.label}</span>
                              <span className="text-gray-500 dark:text-gray-400 text-xs">{option.description}</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Data Sharing</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Allow us to use your data for analytics and improvements</p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={settingsData.privacy.dataSharing}
                          onChange={(e) => handleSettingsChange("privacy", "dataSharing", e.target.checked)}
                        />
                        <div 
                          className={`block w-12 h-6 rounded-full transition-colors ${
                            settingsData.privacy.dataSharing 
                              ? "bg-primary" 
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        ></div>
                        <div 
                          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                            settingsData.privacy.dataSharing 
                              ? "transform translate-x-6" 
                              : ""
                          }`}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Show Email</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Display your email address on your profile</p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={settingsData.privacy.showEmail}
                          onChange={(e) => handleSettingsChange("privacy", "showEmail", e.target.checked)}
                        />
                        <div 
                          className={`block w-12 h-6 rounded-full transition-colors ${
                            settingsData.privacy.showEmail 
                              ? "bg-primary" 
                              : "bg-gray-300 dark:bg-gray-600"
                          }`}
                        ></div>
                        <div 
                          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                            settingsData.privacy.showEmail 
                              ? "transform translate-x-6" 
                              : ""
                          }`}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            {/* Personal Information Tab */}
            {activeTab === "personal" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-secondary/10">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                      Personal Information
                    </CardTitle>
                    <CardDescription>
                      Update your personal details
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Full Name
                        </label>
                        <Input
                          type="text"
                          id="displayName"
                          name="displayName"
                          value={formData?.displayName || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="profession" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Profession
                        </label>
                        <Input
                          type="text"
                          id="profession"
                          name="profession"
                          value={formData?.profession || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Location
                        </label>
                        <Input
                          type="text"
                          id="location"
                          name="location"
                          value={formData?.location || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="availability" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Availability
                        </label>
                        <Input
                          type="text"
                          id="availability"
                          name="availability"
                          value={formData?.availability || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bio
                        </label>
                        <textarea
                          id="bio"
                          name="bio"
                          rows={4}
                          value={formData?.bio || ""}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent shadow-sm"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
          
          {/* Action Buttons */}
          {(activeTab === "personal" || activeTab === "notifications" || activeTab === "privacy") && (
            <motion.div 
              className="mt-8 flex justify-end space-x-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Button
                onClick={handleCancel}
                variant="outline"
                className="px-5 py-2.5 rounded-xl font-semibold"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveProfile}
                disabled={saving}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-md"
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
}