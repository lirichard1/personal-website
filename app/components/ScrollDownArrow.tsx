"use client";

import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollDownArrowProps {
  targetId: string;
}

export default function ScrollDownArrow({ targetId }: ScrollDownArrowProps) {
  // Track vertical scroll position in pixels
  const { scrollY } = useScroll();

  // Map scroll position (0px to 150px) to opacity (1 to 0)
  const opacity = useTransform(scrollY, [0, 150], [1, 0]);

  const handleScroll = () => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.button
      onClick={handleScroll}
      aria-label="Scroll down"
      style={{ opacity }}
      // Smooth continuous floating motion
      animate={{ y: [0, 8, 0] }}
      transition={{
        duration: 1.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="p-2 rounded-full text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
    >
      <svg
        xmlns="http://w3.org"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    </motion.button>
  );
}
