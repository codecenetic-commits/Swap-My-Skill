"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function ResponsiveDesignDemo() {
  const [screenSize, setScreenSize] = useState("desktop");
  
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenSize("mobile");
      } else if (width < 768) {
        setScreenSize("tablet");
      } else {
        setScreenSize("desktop");
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  const breakpoints = [
    { name: "Mobile", size: "< 640px", class: "w-16 h-24" },
    { name: "Tablet", size: "640px - 768px", class: "w-24 h-32" },
    { name: "Desktop", size: "> 768px", class: "w-32 h-40" }
  ];
  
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
            Responsive Design Demo
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            See how our design adapts to different screen sizes
          </motion.p>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 mb-16">
          <div className="flex flex-col items-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Current Screen Size: {screenSize.charAt(0).toUpperCase() + screenSize.slice(1)}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              Resize your browser window to see the demo in action
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {breakpoints.map((bp, index) => (
            <motion.div
              key={bp.name}
              className={`bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white text-center ${
                screenSize === bp.name.toLowerCase() ? "ring-4 ring-yellow-400" : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-bold mb-2">{bp.name}</h3>
              <p className="opacity-90 mb-4">{bp.size}</p>
              <div className="flex justify-center">
                <div className={`${bp.class} bg-white/20 rounded-lg flex items-center justify-center`}>
                  <span className="text-xs font-bold">{bp.name.charAt(0)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Mobile-First Approach
          </h3>
          <p className="opacity-90 max-w-2xl mx-auto mb-6">
            Our design system follows a mobile-first approach, ensuring optimal experience on all devices.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white/20 rounded-full">640px</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">768px</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">1024px</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">1280px</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}