"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const exchanges = [
  {
    id: 1,
    skillOffered: "UI/UX Design",
    skillReceived: "Copywriting",
    user1: {
      name: "Alex Morgan",
      avatar: "/avatars/avatar1.jpg",
      skill: "UI/UX Design"
    },
    user2: {
      name: "Sam Wilson",
      avatar: "/avatars/avatar2.jpg",
      skill: "Copywriting"
    },
    description: "Alex helped Sam redesign his blog, while Sam wrote compelling copy for Alex's startup."
  },
  {
    id: 2,
    skillOffered: "Web Development",
    skillReceived: "Video Editing",
    user1: {
      name: "Taylor Kim",
      avatar: "/avatars/avatar3.jpg",
      skill: "Web Development"
    },
    user2: {
      name: "Jordan Lee",
      avatar: "/avatars/avatar4.jpg",
      skill: "Video Editing"
    },
    description: "Taylor built a portfolio website for Jordan, who created a promotional video for Taylor's business."
  },
  {
    id: 3,
    skillOffered: "Language Tutoring",
    skillReceived: "Photography",
    user1: {
      name: "Morgan Chen",
      avatar: "/avatars/avatar5.jpg",
      skill: "Language Tutoring"
    },
    user2: {
      name: "Casey Smith",
      avatar: "/avatars/avatar6.jpg",
      skill: "Photography"
    },
    description: "Morgan taught Casey conversational Spanish in exchange for professional headshots."
  },
  {
    id: 4,
    skillOffered: "Marketing Strategy",
    skillReceived: "Illustration",
    user1: {
      name: "Riley Johnson",
      avatar: "/avatars/avatar7.jpg",
      skill: "Marketing Strategy"
    },
    user2: {
      name: "Quinn Brown",
      avatar: "/avatars/avatar8.jpg",
      skill: "Illustration"
    },
    description: "Riley developed a social media strategy for Quinn, who created custom illustrations for Riley's brand."
  }
];

export function FeaturedExchanges() {
  return (
    <section id="success-stories" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Success Stories
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Real people exchanging real skills and building meaningful connections.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {exchanges.map((exchange, index) => (
            <motion.div
              key={exchange.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* User 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-xl mb-3">
                    {exchange.user1.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {exchange.user1.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exchange.user1.skill}
                  </p>
                </div>

                {/* Exchange icon */}
                <div className="my-4 md:my-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      />
                    </svg>
                  </div>
                </div>

                {/* User 2 */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-xl mb-3">
                    {exchange.user2.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {exchange.user2.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exchange.user2.skill}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  {exchange.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}