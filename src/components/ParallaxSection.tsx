"use client";

import { useEffect, useRef } from "react";

export function ParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const scrollPosition = window.scrollY;
        const sectionTop = sectionRef.current.offsetTop;
        const sectionHeight = sectionRef.current.offsetHeight;
        
        // Only apply parallax when section is in viewport
        if (scrollPosition > sectionTop - window.innerHeight && scrollPosition < sectionTop + sectionHeight) {
          const scrolled = scrollPosition - sectionTop;
          const parallaxElements = sectionRef.current.querySelectorAll('.parallax-element');
          
          parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.2;
            const yPos = -(scrolled * speed);
            (element as HTMLElement).style.transform = `translate3d(0, ${yPos}px, 0)`;
          });
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <section 
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600 text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Parallax Effect Demo
          </h2>
          <p className="text-xl opacity-90 mb-10">
            Scroll to see the parallax effect in action with layered elements
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </div>
      
      {/* Parallax background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="parallax-element absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-white/10"></div>
        <div className="parallax-element absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-white/10"></div>
        <div className="parallax-element absolute bottom-1/4 left-1/3 w-40 h-40 rounded-full bg-white/10"></div>
        <div className="parallax-element absolute bottom-1/3 right-1/3 w-20 h-20 rounded-full bg-white/10"></div>
      </div>
    </section>
  );
}