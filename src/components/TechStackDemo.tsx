"use client";

import { motion } from "framer-motion";

export function TechStackDemo() {
  const techStack = [
    {
      name: "Next.js",
      description: "React framework for production",
      category: "Framework",
      icon: "N"
    },
    {
      name: "Tailwind CSS",
      description: "Utility-first CSS framework",
      category: "Styling",
      icon: "T"
    },
    {
      name: "Framer Motion",
      description: "Production-ready motion library",
      category: "Animation",
      icon: "F"
    },
    {
      name: "Lenis",
      description: "Smooth scrolling library",
      category: "Scrolling",
      icon: "L"
    },
    {
      name: "GSAP",
      description: "Professional-grade animation library",
      category: "Animation",
      icon: "G"
    },
    {
      name: "Three.js",
      description: "3D library for WebGL",
      category: "3D Graphics",
      icon: "3"
    },
    {
      name: "Shadcn/UI",
      description: "Re-usable components built with Radix UI",
      category: "UI Library",
      icon: "S"
    },
    {
      name: "Radix UI",
      description: "Unstyled, accessible UI primitives",
      category: "UI Library",
      icon: "R"
    }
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
            Technology Stack
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Modern technologies powering our platform
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                  {tech.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {tech.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {tech.category}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Performance Optimized
          </h3>
          <p className="opacity-90 max-w-2xl mx-auto mb-6">
            Our tech stack is carefully selected for optimal performance, developer experience, and user experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-white/20 rounded-full">Server Side Rendering</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">Code Splitting</span>
            <span className="px-4 py-2 bg-white/20 rounded-full">Tree Shaking</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}