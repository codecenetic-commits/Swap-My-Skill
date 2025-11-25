"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { auth, database } from "@/lib/firebase";
import { onAuthStateChanged, User, updateProfile } from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { motion } from "framer-motion";
import { User as UserIcon, BookOpen, Users, MapPin, Clock, Camera } from "lucide-react";
import Script from "next/script";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";

export default function ProfileSetupClient() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    displayName: "",
    bio: "",
    skillsOffered: [] as string[],
    skillsSeeking: [] as string[],
    location: "",
    availability: "",
    profileImageUrl: "" // Add profile image URL to form data
  });
  const [newSkill, setNewSkill] = useState({ offered: "", seeking: "" });
  const [imageUploading, setImageUploading] = useState(false);
  const [cloudinaryLoaded, setCloudinaryLoaded] = useState(false);
  const [cloudinaryError, setCloudinaryError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Check if user is authenticated
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setFormData(prev => ({
          ...prev,
          displayName: currentUser.displayName || currentUser.email?.split("@")[0] || ""
        }));
        
        // Check if user already has profile data
        try {
          const userRef = ref(database, `users/${currentUser.uid}`);
          const snapshot = await get(userRef);
          if (snapshot.exists()) {
            // User already has profile, redirect to dashboard
            router.push("/dashboard");
          }
        } catch (error) {
          console.error("Error checking user profile:", error);
        }
      } else {
        // No user, redirect to auth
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

  const addSkill = (type: "offered" | "seeking") => {
    if (type === "offered" && newSkill.offered.trim()) {
      setFormData(prev => ({
        ...prev,
        skillsOffered: [...prev.skillsOffered, newSkill.offered.trim()]
      }));
      setNewSkill(prev => ({ ...prev, offered: "" }));
    } else if (type === "seeking" && newSkill.seeking.trim()) {
      setFormData(prev => ({
        ...prev,
        skillsSeeking: [...prev.skillsSeeking, newSkill.seeking.trim()]
      }));
      setNewSkill(prev => ({ ...prev, seeking: "" }));
    }
  };

  const removeSkill = (type: "offered" | "seeking", index: number) => {
    setFormData(prev => {
      const newArray = [...(type === "offered" ? prev.skillsOffered : prev.skillsSeeking)];
      newArray.splice(index, 1);
      return {
        ...prev,
        [type === "offered" ? "skillsOffered" : "skillsSeeking"]: newArray
      };
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, type: "offered" | "seeking") => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(type);
    }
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
          if (error) {
            console.error("Cloudinary upload error:", error);
            alert("Error uploading image. Please try again.");
            setImageUploading(false);
            return;
          }
          
          if (result && result.event === "success") {
            const imageUrl = result.info.secure_url;
            setFormData(prev => ({ ...prev, profileImageUrl: imageUrl }));
            setImageUploading(false);
          } else if (result && result.event === "close") {
            // Widget was closed without uploading
            setImageUploading(false);
          } else if (result && result.event === "abort") {
            // Upload was aborted
            setImageUploading(false);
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

  const saveProfile = async () => {
    if (!user) return;

    try {
      const userRef = ref(database, `users/${user.uid}`);
      const profileData = {
        uid: user.uid,
        email: user.email,
        displayName: formData.displayName,
        bio: formData.bio,
        skillsOffered: formData.skillsOffered,
        skillsSeeking: formData.skillsSeeking,
        location: formData.location,
        availability: formData.availability,
        profileImageUrl: formData.profileImageUrl, // Include profile image URL
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };
      
      // Update Firebase Authentication user data
      await updateProfile(user, { 
        displayName: formData.displayName,
        photoURL: formData.profileImageUrl 
      });
      
      await set(userRef, profileData);
      
      // Redirect to dashboard after saving
      router.push("/dashboard");
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black py-12 px-4">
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
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-600">
            <div className="bg-white dark:bg-gray-900 p-6">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
                  Profile Setup
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Complete your profile to start exchanging skills
                </p>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-8">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step === num
                          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                          : step > num
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                      }`}
                    >
                      {num}
                    </div>
                    {num < 3 && (
                      <div
                        className={`flex-1 h-1 mx-2 ${
                          step > num ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"
                        }`}
                      ></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Basic Info */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Basic Information
                  </h2>
                  
                  {/* Profile Image Upload */}
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      {formData.profileImageUrl ? (
                        (() => {
                          // Initialize Cloudinary
                          const cld = new Cloudinary({ cloud: { cloudName: 'debzmeeyp' } });
                          
                          // Extract the public ID from the Cloudinary URL
                          const extractPublicId = (url: string) => {
                            try {
                              const urlParts = url.split('/');
                              const publicIdWithExtension = urlParts[urlParts.length - 1];
                              const publicId = publicIdWithExtension.split('.')[0];
                              return publicId;
                            } catch (error) {
                              console.error("Error extracting public ID from URL:", url, error);
                              return url; // Fallback to the full URL if extraction fails
                            }
                          };
                          
                          const publicId = extractPublicId(formData.profileImageUrl);
                          
                          const img = cld
                            .image(publicId)
                            .format('auto')
                            .quality('auto')
                            .resize(auto().gravity(autoGravity()).width(120).height(120));
                          
                          return <AdvancedImage cldImg={img} className="rounded-full w-24 h-24 object-cover border-4 border-white dark:border-gray-800 shadow" />;
                        })()
                      ) : (
                        <div className="bg-gray-200 dark:bg-gray-700 rounded-full w-24 h-24 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow">
                          <span className="text-4xl font-bold text-gray-500 dark:text-gray-400">
                            {formData.displayName?.charAt(0) || "U"}
                          </span>
                        </div>
                      )}
                      
                      <button
                        onClick={triggerFileInput}
                        disabled={imageUploading || !cloudinaryLoaded || cloudinaryError}
                        className="absolute bottom-2 right-2 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Change profile picture"
                      >
                        {imageUploading ? (
                          <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
                        ) : (
                          <Camera className="h-5 w-5 text-gray-700 dark:text-gray-300" />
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
                          Click the camera icon to upload a profile picture
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Display Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <UserIcon className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="displayName"
                        name="displayName"
                        type="text"
                        value={formData.displayName}
                        onChange={handleInputChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your display name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      rows={4}
                      value={formData.bio}
                      onChange={handleInputChange}
                      className="block w-full px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tell us about yourself and your skills..."
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Location
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="City, Country"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Skills */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Skills
                  </h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Skills You Offer
                    </label>
                    <div className="flex">
                      <input
                        type="text"
                        value={newSkill.offered}
                        onChange={(e) => setNewSkill(prev => ({ ...prev, offered: e.target.value }))}
                        onKeyDown={(e) => handleKeyDown(e, "offered")}
                        className="flex-1 px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-l-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Add a skill you can teach"
                      />
                      <button
                        onClick={() => addSkill("offered")}
                        className="px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-r-lg font-medium hover:opacity-90 transition-opacity"
                      >
                        Add
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {formData.skillsOffered.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill("offered", index)}
                            className="ml-2 text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-100"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Skills You Want to Learn
                    </label>
                    <div className="flex">
                      <input
                        type="text"
                        value={newSkill.seeking}
                        onChange={(e) => setNewSkill(prev => ({ ...prev, seeking: e.target.value }))}
                        onKeyDown={(e) => handleKeyDown(e, "seeking")}
                        className="flex-1 px-3 py-3 border border-gray-300 dark:border-gray-700 rounded-l-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Add a skill you want to learn"
                      />
                      <button
                        onClick={() => addSkill("seeking")}
                        className="px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-r-lg font-medium hover:opacity-90 transition-opacity"
                      >
                        Add
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {formData.skillsSeeking.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill("seeking", index)}
                            className="ml-2 text-purple-600 dark:text-purple-300 hover:text-purple-800 dark:hover:text-purple-100"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Availability */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Availability
                  </h2>
                  
                  <div>
                    <label htmlFor="availability" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      When are you available for skill exchanges?
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        id="availability"
                        name="availability"
                        type="text"
                        value={formData.availability}
                        onChange={handleInputChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., Weekends, Evenings, Flexible"
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h3 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Preview</h3>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <p><span className="font-medium">Name:</span> {formData.displayName || "Not provided"}</p>
                      <p><span className="font-medium">Bio:</span> {formData.bio || "Not provided"}</p>
                      <p><span className="font-medium">Location:</span> {formData.location || "Not provided"}</p>
                      <p><span className="font-medium">Skills Offered:</span> {formData.skillsOffered.length > 0 ? formData.skillsOffered.join(", ") : "None"}</p>
                      <p><span className="font-medium">Skills Seeking:</span> {formData.skillsSeeking.length > 0 ? formData.skillsSeeking.join(", ") : "None"}</p>
                      <p><span className="font-medium">Availability:</span> {formData.availability || "Not provided"}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setStep(prev => Math.max(1, prev - 1))}
                  disabled={step === 1}
                  className={`px-6 py-2 rounded-lg font-medium ${
                    step === 1
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                  }`}
                >
                  Previous
                </button>
                
                {step < 3 ? (
                  <button
                    onClick={() => setStep(prev => Math.min(3, prev + 1))}
                    className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={saveProfile}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    Complete Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}