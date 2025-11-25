"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function AccessibilityDemo() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };
  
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
            Accessibility Demo
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Demonstrating our commitment to accessibility
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Navigation Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Keyboard Navigation
            </h3>
            
            <nav aria-label="Demo navigation" className="mb-8">
              <ul className="flex flex-wrap gap-4">
                <li>
                  <a 
                    href="#" 
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-full font-medium border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-full font-medium border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
            
            <div className="mb-8">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="menu"
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
              >
                {isMenuOpen ? "Close Menu" : "Open Menu"}
              </button>
              
              {isMenuOpen && (
                <div 
                  id="menu" 
                  className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg"
                >
                  <ul className="space-y-2">
                    <li>
                      <a 
                        href="#" 
                        className="block py-2 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus:underline"
                      >
                        Menu Item 1
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#" 
                        className="block py-2 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus:underline"
                      >
                        Menu Item 2
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            
            <div className="flex items-center">
              <span className="mr-3 text-gray-900 dark:text-white">Focus Indicator:</span>
              <div className="w-4 h-4 rounded-full bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"></div>
            </div>
          </motion.div>
          
          {/* Form Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Accessible Form
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-sm font-medium text-gray-900 dark:text-white mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  aria-describedby="name-error"
                />
                <div id="name-error" className="text-red-500 text-sm mt-1 hidden">
                  Name is required
                </div>
              </div>
              
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-gray-900 dark:text-white mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  aria-describedby="email-error"
                />
                <div id="email-error" className="text-red-500 text-sm mt-1 hidden">
                  Please enter a valid email
                </div>
              </div>
              
              <div>
                <label 
                  htmlFor="message" 
                  className="block text-sm font-medium text-gray-900 dark:text-white mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
              >
                Submit
              </button>
            </form>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Accessibility Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 rounded-lg p-4">
              <h4 className="font-bold mb-2">Semantic HTML</h4>
              <p className="text-sm opacity-90">
                Proper use of HTML elements for meaning and structure
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <h4 className="font-bold mb-2">ARIA Labels</h4>
              <p className="text-sm opacity-90">
                Accessible Rich Internet Applications attributes
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <h4 className="font-bold mb-2">Keyboard Navigation</h4>
              <p className="text-sm opacity-90">
                Full navigation using only keyboard controls
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}