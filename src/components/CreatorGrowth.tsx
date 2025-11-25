"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export function CreatorGrowth() {
  const router = useRouter();

  const handleCreatePortfolioClick = () => {
    router.push("/auth");
  };

  const handleBrowseCreatorsClick = () => {
    router.push("/auth");
  };

  return (
    <section id="creator-growth" className="py-20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Showcase Your Skills & Grow Your Network
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Build your portfolio, connect with like-minded creators, and unlock new opportunities through skill exchanges.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <button 
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform"
              onClick={handleCreatePortfolioClick}
            >
              Create Your Portfolio
            </button>
            <button 
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full font-semibold text-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow hover:shadow-md"
              onClick={handleBrowseCreatorsClick}
            >
              Browse Creators
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}