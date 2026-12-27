import React, { useState } from 'react';
import { useJelly } from '../context/JellyContext.jsx';
import { playPop } from '../utils/jellySound.js';

function JellyLetter({ char, gradient }) {
  const { soundEnabled } = useJelly();
  const [active, setActive] = useState(false);

  const trigger = (playSound = false) => {
    setActive(false);
    window.requestAnimationFrame(() => setActive(true));
    if (playSound && soundEnabled) playPop();
  };

  return (
    <span
      aria-hidden="true"
      onMouseEnter={() => trigger(false)}
      onClick={() => trigger(true)}
      onAnimationEnd={() => setActive(false)}
      className={`jelly-letter ${gradient ? 'jelly-letter-gradient' : ''} ${
        active ? 'animate-jelly-letter-boing' : ''
      }`}
    >
      {char}
    </span>
  );
}

export function JellyText({ text = '', gradient = false, className = '' }) {
  const { reducedMotion } = useJelly();

  if (reducedMotion) {
    return (
      <span className={`${gradient ? 'jelly-letter-gradient' : ''} ${className}`}>
        {text}
      </span>
    );
  }

  const words = String(text).split(' ');

  return (
    <span aria-label={text} className={`inline ${className}`}>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {[...word].map((char, cIdx) => (
              <JellyLetter key={`${wIdx}-${cIdx}-${char}`} char={char} gradient={gradient} />
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
}
