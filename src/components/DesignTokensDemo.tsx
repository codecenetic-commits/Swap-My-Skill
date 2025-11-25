"use client";

import { motion } from "framer-motion";

export function DesignTokensDemo() {
  const colors = [
    { name: "Primary", value: "bg-blue-500", hex: "#3b82f6" },
    { name: "Secondary", value: "bg-violet-500", hex: "#8b5cf6" },
    { name: "Accent", value: "bg-pink-500", hex: "#ec4899" },
    { name: "Background Light", value: "bg-white", hex: "#ffffff" },
    { name: "Background Dark", value: "bg-gray-900", hex: "#111827" },
    { name: "Text Light", value: "bg-gray-900", hex: "#111827" },
    { name: "Text Dark", value: "bg-white", hex: "#ffffff" },
  ];
  
  const typography = [
    { name: "Heading 1", class: "text-4xl font-bold", size: "36px" },
    { name: "Heading 2", class: "text-3xl font-bold", size: "30px" },
    { name: "Heading 3", class: "text-2xl font-bold", size: "24px" },
    { name: "Body Text", class: "text-base", size: "16px" },
    { name: "Small Text", class: "text-sm", size: "14px" },
  ];
  
  const spacing = [
    { name: "xs", value: "0.25rem", class: "w-1 h-1" },
    { name: "sm", value: "0.5rem", class: "w-2 h-2" },
    { name: "md", value: "1rem", class: "w-4 h-4" },
    { name: "lg", value: "1.5rem", class: "w-6 h-6" },
    { name: "xl", value: "2rem", class: "w-8 h-8" },
    { name: "2xl", value: "3rem", class: "w-12 h-12" },
  ];
  
  const borderRadius = [
    { name: "sm", value: "0.25rem", class: "rounded-sm" },
    { name: "md", value: "0.5rem", class: "rounded-md" },
    { name: "lg", value: "0.75rem", class: "rounded-lg" },
    { name: "xl", value: "1rem", class: "rounded-xl" },
    { name: "2xl", value: "1.5rem", class: "rounded-2xl" },
    { name: "full", value: "9999px", class: "rounded-full" },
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
            Design Tokens
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Consistent design values used throughout our system
          </motion.p>
        </div>
        
        {/* Colors */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Color Palette
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {colors.map((color, index) => (
              <motion.div
                key={color.name}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-16 h-16 mx-auto rounded-lg ${color.value} mb-4`}></div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                  {color.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {color.hex}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Typography */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Typography
          </h3>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="space-y-6">
              {typography.map((type, index) => (
                <motion.div
                  key={type.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center">
                    <div className="w-32 text-gray-600 dark:text-gray-400">
                      {type.name}
                    </div>
                    <div className="flex-1">
                      <div className={`${type.class} text-gray-900 dark:text-white`}>
                        The quick brown fox jumps over the lazy dog
                      </div>
                    </div>
                    <div className="w-16 text-right text-gray-600 dark:text-gray-400 text-sm">
                      {type.size}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Spacing */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Spacing Scale
          </h3>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="space-y-6">
              {spacing.map((space, index) => (
                <motion.div
                  key={space.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center">
                    <div className="w-16 text-gray-600 dark:text-gray-400">
                      {space.name}
                    </div>
                    <div className="flex-1 flex items-center">
                      <div className={`${space.class} bg-blue-500 mr-4`}></div>
                      <div className="text-gray-900 dark:text-white">
                        {space.value}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Border Radius */}
        <section>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Border Radius
          </h3>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="space-y-6">
              {borderRadius.map((radius, index) => (
                <motion.div
                  key={radius.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center">
                    <div className="w-16 text-gray-600 dark:text-gray-400">
                      {radius.name}
                    </div>
                    <div className="flex-1 flex items-center">
                      <div className={`w-16 h-16 bg-blue-500 ${radius.class} mr-4`}></div>
                      <div className="text-gray-900 dark:text-white">
                        {radius.value}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}