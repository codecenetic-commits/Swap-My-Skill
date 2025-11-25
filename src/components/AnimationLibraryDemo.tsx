"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function AnimationLibraryDemo() {
  const [activeAnimation, setActiveAnimation] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAnimation((prev) => (prev + 1) % 3);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Animation Libraries
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Showcasing the power of our animation libraries
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Framer Motion */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                F
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Framer Motion
              </h3>
            </div>
            
            <div className="h-48 flex items-center justify-center mb-6">
              <AnimatePresence mode="wait">
                {activeAnimation === 0 && (
                  <motion.div
                    key="framer"
                    initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotate: 180 }}
                    transition={{ duration: 0.5 }}
                    className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl"
                  >
                    FM
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Production-ready motion library for React with powerful features:
            </p>
            <ul className="text-gray-600 dark:text-gray-300 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Declarative animations
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Gesture support
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                Layout animations
              </li>
            </ul>
          </div>
          
          {/* GSAP */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                G
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                GSAP
              </h3>
            </div>
            
            <div className="h-48 flex items-center justify-center mb-6">
              <div className="relative w-24 h-24">
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl"
                >
                  GS
                </motion.div>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Professional-grade animation library with advanced features:
            </p>
            <ul className="text-gray-600 dark:text-gray-300 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>
                Timeline control
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>
                Scroll-triggered animations
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-3"></span>
                Physics-based motion
              </li>
            </ul>
          </div>
          
          {/* Three.js */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Three.js
              </h3>
            </div>
            
            <div className="h-48 flex items-center justify-center mb-6">
              <div className="relative w-24 h-24">
                <motion.div
                  animate={{ 
                    rotateX: [0, 360],
                    rotateY: [0, 360]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl"
                >
                  3D
                </motion.div>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Powerful 3D library for creating immersive experiences:
            </p>
            <ul className="text-gray-600 dark:text-gray-300 space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>
                WebGL rendering
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>
                Physics engines
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>
                Post-processing effects
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            Performance Optimized Animations
          </h3>
          <p className="opacity-90 max-w-2xl mx-auto mb-6">
            All our animations are optimized for performance with GPU acceleration and efficient rendering.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white/20 rounded-full">60 FPS</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">GPU Accelerated</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">Reduced Motion Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}