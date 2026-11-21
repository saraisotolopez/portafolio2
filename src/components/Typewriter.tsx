'use client';

import { useEffect, useState } from 'react';

// Escribe y borra palabras en bucle, como una terminal
export default function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const finished = !deleting && text === word;
    const empty = deleting && text === '';
    const delay = finished ? 1700 : empty ? 300 : deleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (empty) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span>
      {text}
      <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[3px] bg-cyan animate-blink" />
    </span>
  );
}