"use client";

import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function ScrollAnimationDemo() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8 }
      });
    }
  }, [inView, controls]);

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Scroll Animation Demo
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Scroll down to see animations in action
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              ref={ref}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-6">
                {item}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Animation {item}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                This card animates when it enters the viewport during scrolling.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}