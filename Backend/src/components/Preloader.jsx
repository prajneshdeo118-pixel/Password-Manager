import React, { useState, useEffect } from 'react';
import './Preloader.css';

const words = [
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'నమస్కారం', lang: 'te' },
  { text: 'Hello', lang: 'en' },
  { text: 'নমস্কার', lang: 'bn' },
  { text: 'Hola', lang: 'es' }
];

export default function Preloader({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    // 1. If there are still words to show, cycle them quickly
    if (currentIndex < words.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 380); // Fast 380ms interval
      return () => clearTimeout(timer);
    } 
    // 2. If it's the last word, start the exit sequences
    else {
      const startAnim = setTimeout(() => {
        setIsTransitioning(true); // Triggers the slide-up CSS animations
        
        // Tell the parent component to start showing the landing page
        // We do this 100ms INTO the animation, so it aligns with the faster sweep
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 100); 

        // Completely unmount the component from DOM after the animation finishes
        setTimeout(() => {
          setIsUnmounted(true);
        }, 800); 

      }, 150); // Launch almost immediately after the last word
      return () => clearTimeout(startAnim);
    }
  }, [currentIndex, onComplete]);

  // Prevent rendering if the preloader has fully finished its exit
  if (isUnmounted) return null;

  return (
    <div className="preloader-wrapper">
      <div className={`preloader-bg ${isTransitioning ? 'slide-up-bg' : ''}`}>
        <div className={`words-container ${isTransitioning ? 'fade-out' : ''}`}>
          {words.map((word, index) => (
            <div 
              key={word.lang}
              className={`
                word 
                ${index === currentIndex ? 'active' : ''} 
                ${index < currentIndex ? 'exit' : ''}
                ${index > currentIndex ? 'upcoming' : ''}
              `}
            >
              {word.text}<span>.</span>
            </div>
          ))}
        </div>
        <div className={`preloader-curve ${isTransitioning ? 'slide-up-curve' : ''}`}></div>
      </div>
    </div>
  );
}
