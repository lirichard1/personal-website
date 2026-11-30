'use client';

import { motion } from 'motion/react';

export function FadeInText({ text }: { text: string }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400"
    >
      {text}
    </motion.h1>
  );
}
