"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { IconShowcase } from "@/components/IconShowcase";
import { ThemeToggleDemo } from "@/components/ThemeToggleDemo";
import { AnimationPerformanceGuide } from "@/components/AnimationPerformanceGuide";
import { AccessibilityDemo } from "@/components/AccessibilityDemo";
import { DesignTokensDemo } from "@/components/DesignTokensDemo";
import { ComponentLibraryDemo } from "@/components/ComponentLibraryDemo";
import { TechStackDemo } from "@/components/TechStackDemo";
import { AnimationLibraryDemo } from "@/components/AnimationLibraryDemo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default function DesignSystem() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Navigation />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Breadcrumbs items={[
          { name: 'Home', href: '/' },
          { name: 'Design System', href: '/design' }
        ]} />
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Design System
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A showcase of our design components and patterns
          </p>
        </div>

        {/* Design Tokens */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Design Tokens
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <DesignTokensDemo />
          </div>
        </section>

        {/* Color Palette */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Color Palette
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Primary Colors
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-blue-500"></div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900 dark:text-white">Blue 500</p>
                    <p className="text-sm text-gray-500">#3b82f6</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-violet-500"></div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900 dark:text-white">Violet 500</p>
                    <p className="text-sm text-gray-500">#8b5cf6</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-pink-500"></div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900 dark:text-white">Pink 500</p>
                    <p className="text-sm text-gray-500">#ec4899</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Gradients
              </h3>
              <div className="space-y-4">
                <div className="h-12 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500"></div>
                <div className="h-12 rounded-lg bg-gradient-to-r from-violet-500 to-pink-500"></div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Neutrals
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-white border border-gray-200"></div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900 dark:text-white">White</p>
                    <p className="text-sm text-gray-500">#ffffff</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-lg bg-gray-900"></div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900 dark:text-white">Gray 900</p>
                    <p className="text-sm text-gray-500">#111827</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Typography
          </h2>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Heading 1</p>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Trade skills. Not money.</h1>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Heading 2</p>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">How SwapMySkill Works</h2>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Heading 3</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Offer Your Skill</h3>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Body Text</p>
                <p className="text-gray-600 dark:text-gray-300">
                  Offer what you do best. Get what you need — directly.
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Small Text</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Verified profiles and transparent reviews help you choose reliable partners.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Buttons
          </h2>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity">
                Primary Button
              </button>
              <button className="px-6 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-full font-semibold border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                Secondary Button
              </button>
              <button className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-semibold hover:opacity-90 transition-opacity">
                Dark Button
              </button>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Cards
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Standard Card
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                This is a standard card component with a subtle shadow and border.
              </p>
              <button className="text-blue-500 hover:text-blue-600 font-medium">
                Learn more
              </button>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">
                Gradient Card
              </h3>
              <p className="mb-4 opacity-90">
                This is a gradient card with white text for high contrast.
              </p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </section>

        {/* Animations */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Animations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Hover Scale
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                This card scales on hover and tap interactions.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Fade In
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                This card fades in when it enters the viewport.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg text-center"
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Floating
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                This card has a continuous floating animation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Icons */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Icons
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <IconShowcase />
          </div>
        </section>

        {/* Theme Toggle */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Theme Toggle
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <ThemeToggleDemo />
          </div>
        </section>

        {/* Animation Performance */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Animation Performance
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <AnimationPerformanceGuide />
          </div>
        </section>

        {/* Accessibility */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Accessibility
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <AccessibilityDemo />
          </div>
        </section>

        {/* Component Library */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Component Library
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <ComponentLibraryDemo />
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Technology Stack
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <TechStackDemo />
          </div>
        </section>

        {/* Animation Libraries */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Animation Libraries
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            <AnimationLibraryDemo />
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
}