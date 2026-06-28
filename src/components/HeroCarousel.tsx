import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const videoFiles = [
  "/videos/1.mp4",
  "/videos/2 (1).mp4",
  "/videos/2 (2).mp4",
  "/videos/2 (3).mp4",
  "/videos/2 (4).mp4",
  "/videos/2 (5).mp4",
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(2); // Start in the middle

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % videoFiles.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + videoFiles.length) % videoFiles.length);
  };

  const getCardStyle = (index: number) => {
    // Calculate distance accounting for wrap-around
    let diff = index - currentIndex;
    const len = videoFiles.length;

    // Handle wrap around
    if (diff > Math.floor(len / 2)) diff -= len;
    if (diff < -Math.floor(len / 2)) diff += len;

    let x = 0;
    let scale = 1;
    let opacity = 1;
    let zIndex = 3;

    if (diff === 0) {
      x = 0;
      scale = 1;
      opacity = 1;
      zIndex = 3;
    } else if (diff === 1) {
      x = 250;
      scale = 0.8;
      opacity = 0.6;
      zIndex = 2;
    } else if (diff === -1) {
      x = -250;
      scale = 0.8;
      opacity = 0.6;
      zIndex = 2;
    } else if (diff === 2) {
      x = 450;
      scale = 0.6;
      opacity = 0.3;
      zIndex = 1;
    } else if (diff === -2) {
      x = -450;
      scale = 0.6;
      opacity = 0.3;
      zIndex = 1;
    } else {
      // Hide any other cards beyond the nearest 5
      x = diff > 0 ? 500 : -500;
      scale = 0;
      opacity = 0;
      zIndex = 0;
    }

    return { x, scale, opacity, zIndex };
  };

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden py-10">
      
      {/* Navigation Buttons */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-20 z-50 pointer-events-none">
        <button 
          onClick={handlePrev} 
          className="w-12 h-12 rounded-full bg-black/50 border border-red-500/30 text-white flex items-center justify-center pointer-events-auto hover:bg-red-500 hover:scale-110 transition-all backdrop-blur-md"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={handleNext} 
          className="w-12 h-12 rounded-full bg-black/50 border border-red-500/30 text-white flex items-center justify-center pointer-events-auto hover:bg-red-500 hover:scale-110 transition-all backdrop-blur-md"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="relative w-full max-w-[320px] h-[550px]">
        <AnimatePresence initial={false}>
          {videoFiles.map((url, i) => {
            const { x, scale, opacity, zIndex } = getCardStyle(i);
            
            return (
              <motion.div
                key={url}
                className="absolute top-0 left-0 w-full h-full rounded-2xl overflow-hidden border border-red-500/20 shadow-2xl bg-black"
                initial={false}
                animate={{
                  x,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut"
                }}
                onClick={() => setCurrentIndex(i)}
              >
                {/* Overlay to intercept clicks when not focused */}
                {zIndex !== 3 && (
                  <div className="absolute inset-0 z-20 cursor-pointer bg-black/40" />
                )}
                <video
                  src={url}
                  className="w-full h-full object-cover pointer-events-auto"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroCarousel;
