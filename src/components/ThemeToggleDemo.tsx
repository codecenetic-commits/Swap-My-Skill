"use client";

import { useTheme } from "@/components/ThemeProvider";
import { motion } from "framer-motion";

export function ThemeToggleDemo() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Theme Toggle Demo
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Switch between light and dark themes
          </p>
        </div>
        
        <div className="flex justify-center">
          <motion.button
            onClick={toggleTheme}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Toggle to {theme === "light" ? "Dark" : "Light"} Mode
          </motion.button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Current Theme: {theme}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              This component demonstrates the theme toggle functionality. 
              The theme preference is saved in localStorage and persists between sessions.
            </p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Theme Features
            </h3>
            <ul className="text-gray-600 dark:text-gray-300 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Automatic system preference detection
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Persistent theme selection
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Smooth transitions between themes
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}