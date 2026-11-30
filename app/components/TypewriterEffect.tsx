'use client';

import Typewriter from 'typewriter-effect';

export function TypewriterEffect({ text }: { text: string }) {
  return (
    <Typewriter
      onInit={(typewriter) => {
        typewriter
          .typeString(text + " ")
          .pasteString('<span class="animate-wave">👋</span>', null)
          .pauseFor(2000)
            .callFunction((state) => {
                state.elements.cursor.style.display = 'none';
            })
          .start();
      }}
    />
  );
}