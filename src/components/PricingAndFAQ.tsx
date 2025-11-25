"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, CheckCircle } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "Is SwapMySkill really free to use?",
    answer: "Yes! Our platform is completely free for all basic features. You can browse skills, create exchanges, and connect with other users at no cost. We only charge a small fee for optional premium features."
  },
  {
    id: 2,
    question: "How do I ensure the quality of skills being offered?",
    answer: "We have a robust verification system and review process. All users can rate and review their exchange partners, and we highlight top-rated users. You can also view portfolios and previous exchanges before agreeing to a trade."
  },
  {
    id: 3,
    question: "What if the skill exchange doesn't work out?",
    answer: "We encourage clear communication upfront about expectations. If an exchange isn't working, you can cancel it at any time. Our community guidelines and support team are here to help resolve any issues."
  },
  {
    id: 4,
    question: "How do I protect my intellectual property?",
    answer: "We recommend only sharing what's necessary for the exchange. For creative work, you can share watermarked versions or samples. Our terms of service protect your rights, and you retain ownership of all your work."
  },
  {
    id: 5,
    question: "Can I offer partial skills or combine multiple skills?",
    answer: "Absolutely! Many users offer packages of related skills. For example, a designer might offer both logo design and business card design together. You can also break down larger projects into manageable exchanges."
  },
  {
    id: 6,
    question: "How does the matching system work?",
    answer: "Our algorithm matches users based on skill needs and offerings, location (if relevant), ratings, and activity level. You can also search and browse skills manually to find the perfect match."
  }
];

export function PricingAndFAQ() {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="pricing-faq" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Everything you need to know about skill swapping on our platform.
          </motion.p>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              100% Free Skill Exchange
            </h3>
            <p className="text-blue-100 mb-6">
              Our platform is completely free for all basic features. No hidden fees, no subscriptions.
            </p>
            <button className="px-6 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-colors" aria-label="Get started with SwapMySkill">
              Get Started Today
            </button>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <button
                  className="flex justify-between items-center w-full p-6 text-left"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={openFaqId === faq.id}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaqId === faq.id ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                
                {openFaqId === faq.id && (
                  <motion.div
                    id={`faq-answer-${faq.id}`}
                    className="px-6 pb-6 text-gray-600 dark:text-gray-300"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}