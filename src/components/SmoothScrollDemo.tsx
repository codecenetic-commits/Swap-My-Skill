"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

export function SmoothScrollDemo() {
  // This component demonstrates how smooth scrolling works
  // The actual implementation is in the LenisProvider
  
  useEffect(() => {
    // We could add additional scroll-related functionality here
    // For example, updating progress indicators or scroll-based animations
  }, []);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  
  return (
    <section className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Smooth Scroll Demo
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Experience buttery smooth scrolling throughout the page
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-6">
              1
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Enhanced Experience
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Lenis provides a smoother scrolling experience compared to native browser scrolling.
            </p>
            <button 
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
              onClick={() => scrollToSection('smooth-scroll-demo')}
            >
              Try It
            </button>
          </motion.div>
          
          <motion.div
            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-6">
              2
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Customizable
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Adjust scroll speed and easing to match your brand's personality.
            </p>
            <button 
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
              onClick={() => scrollToSection('smooth-scroll-demo')}
            >
              Try It
            </button>
          </motion.div>
          
          <motion.div
            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-6">
              3
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Performant
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Optimized for performance with minimal impact on your page's loading time.
            </p>
            <button 
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
              onClick={() => scrollToSection('smooth-scroll-demo')}
            >
              Try It
            </button>
          </motion.div>
        </div>
        
        <motion.div 
          id="smooth-scroll-demo"
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Scroll Down to See the Effect
          </h3>
          <p className="opacity-90 max-w-2xl mx-auto mb-6">
            Notice how smooth and fluid the scrolling feels compared to standard browser scrolling.
          </p>
          <div className="flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}