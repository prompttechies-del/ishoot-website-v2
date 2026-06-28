import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { InstagramEmbed } from 'react-social-media-embed';

const carouselItems = [
  {
    id: 1,
    url: "/videos/1.mp4",
    title: "VIDEO 1"
  },
  {
    id: 2,
    url: "/videos/2 (1).mp4",
    title: "VIDEO 2"
  },
  {
    id: 3,
    url: "/videos/2 (2).mp4",
    title: "VIDEO 3"
  },
  {
    id: 4,
    url: "/videos/2 (3).mp4",
    title: "VIDEO 4"
  },
  {
    id: 5,
    url: "/videos/2 (4).mp4",
    title: "VIDEO 5"
  },
  {
    id: 6,
    url: "/videos/2 (5).mp4",
    title: "VIDEO 6"
  }
];

const VideoCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const getIndex = (offset: number) => {
    return (activeIndex + offset + carouselItems.length) % carouselItems.length;
  };

  const centerIndex = activeIndex;
  const leftIndex = getIndex(-1);
  const rightIndex = getIndex(1);

  const variants = {
    center: {
      x: "0%",
      scale: 1,
      zIndex: 10,
      opacity: 1,
      filter: "brightness(1)",
    },
    left: {
      x: "-85%",
      scale: 0.8,
      zIndex: 5,
      opacity: 1,
      filter: "brightness(0.3)",
    },
    right: {
      x: "85%",
      scale: 0.8,
      zIndex: 5,
      opacity: 1,
      filter: "brightness(0.3)",
    },
    hidden: {
      x: "0%",
      scale: 0.5,
      zIndex: 0,
      opacity: 0,
    }
  };

  return (
    <div className="w-full bg-[#050505] relative min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="text-center mb-16 z-10 relative">
        <h2 className="text-4xl md:text-6xl font-bold text-white font-display mb-4">
          Viral <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Work</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Swipe through our top-performing campaigns.
        </p>
      </div>

      <div className="relative w-full max-w-7xl h-[650px] md:h-[750px] flex items-center justify-center z-10">
        
        {/* Navigation Buttons */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 md:left-12 z-20 p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-500 transition-all backdrop-blur-md"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute right-4 md:right-12 z-20 p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-500 transition-all backdrop-blur-md"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
          {carouselItems.map((item, index) => {
            let position = "hidden";
            if (index === centerIndex) position = "center";
            else if (index === leftIndex) position = "left";
            else if (index === rightIndex) position = "right";

            const isCenter = position === "center";

            return (
              <motion.div
                key={item.id}
                variants={variants}
                initial="hidden"
                animate={position}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-[300px] h-[520px] md:w-[380px] md:h-[660px] flex flex-col items-center justify-center"
              >
                {/* Video Card */}
                <div 
                  className={`relative w-full h-full rounded-[30px] overflow-hidden transition-all duration-500 bg-[#111] flex items-center justify-center ${
                    isCenter ? "border-[2px] border-cyan-400 shadow-[0_0_40px_rgba(6,182,212,0.15)]" : "border-none"
                  }`}
                >
                  {item.isInsta ? (
                    <div className="w-full h-[110%] flex items-center justify-center pointer-events-auto scale-110 bg-white">
                      <InstagramEmbed url={item.url} width="100%" />
                    </div>
                  ) : (
                    <video
                      src={item.url}
                      className="absolute inset-0 w-full h-full object-cover bg-[#111]"
                      autoPlay
                      muted
                      loop
                      playsInline
                      onCanPlay={(e) => { e.currentTarget.play().catch(() => {}) }}
                    ></video>
                  )}

                  {/* Click interceptor for side cards */}
                  {!isCenter && (
                    <div 
                      className="absolute inset-0 z-10 cursor-pointer bg-black/40" 
                      onClick={position === "left" ? prevSlide : nextSlide}
                    />
                  )}
                </div>

                {/* Caption below the card */}
                <motion.div 
                  animate={{ 
                    opacity: isCenter ? 1 : 0.3,
                    y: isCenter ? 40 : 20,
                  }}
                  transition={{ duration: 0.5 }}
                  className={`absolute -bottom-16 w-[150%] text-center font-bold tracking-widest text-xs md:text-sm whitespace-nowrap ${
                    isCenter ? "text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" : "text-gray-500"
                  }`}
                >
                  {item.title}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VideoCarousel;
