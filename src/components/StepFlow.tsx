"use client";

import { motion } from "framer-motion";
import { CheckCircle, Users, ArrowRightLeft } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Offer Your Skill",
    description: "List what you're good at - from coding to cooking, anything goes."
  },
  {
    id: 2,
    icon: <Users className="w-8 h-8" />,
    title: "Get Matched",
    description: "Our system finds people who need your skill and offer what you want."
  },
  {
    id: 3,
    icon: <ArrowRightLeft className="w-8 h-8" />,
    title: "Exchange Directly",
    description: "Connect with your match and swap skills directly - no middleman."
  }
];

export function StepFlow() {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            How SwapMySkill Works
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Trading skills has never been easier. Follow these simple steps to get started.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl z-10">
                  {step.id}
                </div>
                
                {/* Step card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full border border-gray-100 dark:border-gray-700">
                  <div className="text-blue-500 dark:text-blue-400 mb-6" role="img" aria-label={`${step.title} icon`}>
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}