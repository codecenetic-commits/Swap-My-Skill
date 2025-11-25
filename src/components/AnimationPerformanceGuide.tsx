"use client";

import { motion } from "framer-motion";

export function AnimationPerformanceGuide() {
  const performanceTips = [
    {
      title: "Use transform and opacity",
      description: "These properties are GPU-accelerated and won't trigger layout recalculations.",
      example: "transform: translateX(100px); opacity: 0.5;"
    },
    {
      title: "Limit box-shadow usage",
      description: "Heavy box-shadows can cause performance issues during animations.",
      example: "box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
    },
    {
      title: "Use will-change sparingly",
      description: "Only apply to elements that will actually change, and remove when done.",
      example: "will-change: transform, opacity;"
    },
    {
      title: "Debounce scroll handlers",
      description: "Use requestAnimationFrame or debounce functions for scroll-based animations.",
      example: "requestAnimationFrame(() => { /* animation code */ });"
    },
    {
      title: "Disable animations for prefers-reduced-motion",
      description: "Respect user preferences for reduced motion.",
      example: "@media (prefers-reduced-motion: reduce) { animation: none; }"
    },
    {
      title: "Optimize Three.js scenes",
      description: "Dispose of geometries and materials properly, and use instancing for repeated objects.",
      example: "geometry.dispose(); material.dispose();"
    }
  ];
  
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Animation Performance Guide
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Best practices for creating smooth, performant animations
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {performanceTips.map((tip, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {tip.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {tip.description}
              </p>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 font-mono text-sm">
                {tip.example}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Performance Testing
          </h3>
          <p className="opacity-90 max-w-2xl mx-auto mb-6">
            Use browser dev tools to monitor FPS, CPU usage, and memory consumption during animations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white/20 rounded-full">Chrome DevTools</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">Firefox Performance</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">Safari Web Inspector</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}