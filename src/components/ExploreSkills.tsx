"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Palette, PenTool, Video, Music, Camera, Globe } from "lucide-react";
import Link from "next/link";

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
];

export function ExploreSkills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(skill => {
    return activeCategory === "all" || skill.category === activeCategory;
  });

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Explore Skills
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Discover what others are offering and find the perfect skill exchange.
          </motion.p>
        </div>

        {/* Category filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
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

        {/* CTA Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link href="/skills">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform" aria-label="View all available skills">
              View All Skills
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}