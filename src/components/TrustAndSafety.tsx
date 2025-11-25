"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Star, Users, Award } from "lucide-react";

const trustPoints = [
  {
    id: 1,
    icon: <Shield className="w-8 h-8" />,
    title: "Verified Profiles",
    description: "All users go through identity verification to ensure authenticity."
  },
  {
    id: 2,
    icon: <Star className="w-8 h-8" />,
    title: "Rating System",
    description: "Transparent reviews and ratings help you choose reliable partners."
  },
  {
    id: 3,
    icon: <Users className="w-8 h-8" />,
    title: "Community Guidelines",
    description: "Clear rules and moderation keep our community safe and respectful."
  },
  {
    id: 4,
    icon: <Award className="w-8 h-8" />,
    title: "Quality Assurance",
    description: "Our team reviews exchanges to maintain high-quality standards."
  }
];

export function TrustAndSafety() {
  return (
    <section id="trust-safety" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Trust & Safety
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Your security is our priority. We've built robust systems to protect you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white mx-auto mb-6">
                {point.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {point.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Free & Fair Exchange
          </h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-6">
            No fees, no hidden costs. Our platform is completely free to use. We only take a small percentage for payment processing when you choose to use our optional payment features.
          </p>
          <Link href="/legal#privacy" className="px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block">
            Learn More About Our Policies
          </Link>
        </motion.div>
      </div>
    </section>
  );
}