"use client";

import Script from 'next/script';
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Code, Palette, PenTool, Video, Music, Camera, Globe } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const categories = [
  { id: "all", name: "All Skills", icon: null },
  { id: "dev", name: "Development", icon: <Code className="w-5 h-5" /> },
  { id: "design", name: "Design", icon: <Palette className="w-5 h-5" /> },
  { id: "writing", name: "Writing", icon: <PenTool className="w-5 h-5" /> },
  { id: "video", name: "Video", icon: <Video className="w-5 h-5" /> },
  { id: "music", name: "Music", icon: <Music className="w-5 h-5" /> },
  { id: "photo", name: "Photography", icon: <Camera className="w-5 h-5" /> },
  { id: "marketing", name: "Marketing", icon: <Globe className="w-5 h-5" /> },
];

// Extended skills data with more entries for the comprehensive listing
const skills = [
  { id: 1, name: "React Development", category: "dev" },
  { id: 2, name: "UI/UX Design", category: "design" },
  { id: 3, name: "Copywriting", category: "writing" },
  { id: 4, name: "Video Editing", category: "video" },
  { id: 5, name: "Logo Design", category: "design" },
  { id: 6, name: "SEO Optimization", category: "marketing" },
  { id: 7, name: "Mobile App Development", category: "dev" },
  { id: 8, name: "Content Writing", category: "writing" },
  { id: 9, name: "Motion Graphics", category: "video" },
  { id: 10, name: "Brand Identity", category: "design" },
  { id: 11, name: "Social Media Management", category: "marketing" },
  { id: 12, name: "Photography", category: "photo" },
  { id: 13, name: "Node.js Development", category: "dev" },
  { id: 14, name: "Illustration", category: "design" },
  { id: 15, name: "Technical Writing", category: "writing" },
  { id: 16, name: "3D Animation", category: "video" },
  { id: 17, name: "Web Design", category: "design" },
  { id: 18, name: "Email Marketing", category: "marketing" },
  { id: 19, name: "Data Analysis", category: "dev" },
  { id: 20, name: "Digital Painting", category: "design" },
  { id: 21, name: "Script Writing", category: "writing" },
  { id: 22, name: "Drone Videography", category: "video" },
  { id: 23, name: "Sound Design", category: "music" },
  { id: 24, name: "Portrait Photography", category: "photo" },
  { id: 25, name: "PPC Advertising", category: "marketing" },
  { id: 26, name: "Game Development", category: "dev" },
  { id: 27, name: "Typography Design", category: "design" },
  { id: 28, name: "Grant Writing", category: "writing" },
  { id: 29, name: "Color Grading", category: "video" },
  { id: 30, name: "Music Production", category: "music" },
  { id: 31, name: "Product Photography", category: "photo" },
  { id: 32, name: "Influencer Marketing", category: "marketing" },
  { id: 33, name: "Blockchain Development", category: "dev" },
  { id: 34, name: "Packaging Design", category: "design" },
  { id: 35, name: "Resume Writing", category: "writing" },
  { id: 36, name: "Documentary Filmmaking", category: "video" },
  { id: 37, name: "Audio Engineering", category: "music" },
  { id: 38, name: "Food Photography", category: "photo" },
  { id: 39, name: "Affiliate Marketing", category: "marketing" },
  { id: 40, name: "Machine Learning", category: "dev" },
];

export default function AllSkillsClientPage({ skillsSchema }: { skillsSchema: any }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSkills = skills.filter(skill => {
    const matchesCategory = activeCategory === "all" || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Script
        id="skills-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(skillsSchema),
        }}
      />
      <div className="min-h-screen bg-white dark:bg-black">
        <Navigation />
        
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <motion.h1 
                className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                All Digital Skills
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Discover the complete range of skills available on SwapMySkill. 
                Find what you need and offer what you're good at.
              </motion.p>
            </div>

            {/* Search bar */}
            <motion.div 
              className="max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-4 border border-gray-300 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search for skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search for skills"
                />
              </div>
            </motion.div>

            {/* Category filters */}
            <motion.div 
              className="flex flex-wrap justify-center gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                  aria-label={`Filter by ${category.name}`}
                >
                  <div className="flex items-center gap-2">
                    {category.icon && <span role="img" aria-label={`${category.name} category icon`}>{category.icon}</span>}
                    <span>{category.name}</span>
                  </div>
                </button>
              ))}
            </motion.div>

            {/* Skills grid */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 cursor-pointer transform hover:-translate-y-1 transition-transform"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {skill.name}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {categories.find(cat => cat.id === skill.category)?.name}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* No results message */}
            {filteredSkills.length === 0 && (
              <motion.div 
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No skills found matching your search. Try a different query.
                </p>
              </motion.div>
            )}

            {/* Skills count */}
            <motion.div 
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <p className="text-gray-500 dark:text-gray-400">
                Showing {filteredSkills.length} of {skills.length} skills
              </p>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}