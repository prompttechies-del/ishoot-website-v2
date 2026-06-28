import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const instagramReels = [
  "https://www.instagram.com/p/DZ0M5SapJZR/embed/",
  "https://www.instagram.com/p/DYmn0S2zIXG/embed/",
  "https://www.instagram.com/p/DWn8EW2iXhG/embed/",
  "https://www.instagram.com/p/DWmG9SUCdZ1/embed/",
  "https://www.instagram.com/p/DWGe8puCW24/embed/",
];

const ParallaxGallery = () => {
  const gallery = useRef(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const lenis = new Lenis();

      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };

      const resize = () => {
        setDimension({ width: window.innerWidth, height: window.innerHeight });
      };

      window.addEventListener("resize", resize);
      requestAnimationFrame(raf);
      resize();

      return () => {
        window.removeEventListener("resize", resize);
        lenis.destroy(); 
      };
    }
  }, []);

  return (
    <div className="w-full bg-[#0a0a0a] relative overflow-hidden">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <section className="relative flex min-h-[50vh] flex-col items-center justify-center pt-24 pb-12 z-10">
        
        <div className="flex flex-col items-center text-center max-w-5xl px-6">
          
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, ease: "easeOut" }}
             className="mb-8 flex flex-col items-center gap-4"
          >
            <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-red-500/50 to-transparent"></div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
              Agency Portfolio
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-9xl"
          >
            Viral <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Work</span>
          </motion.h1>

          <motion.div
             initial={{ opacity: 0, width: 0 }}
             whileInView={{ opacity: 1, width: "100px" }}
             viewport={{ once: true }}
             transition={{ duration: 1, delay: 0.4 }}
             className="my-8 h-1 rounded-full bg-white/10"
          />

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-xl text-lg font-light leading-relaxed text-gray-400 sm:text-xl"
          >
            A curated selection of high-impact short-form content. 
            <br className="hidden sm:block"/>
            Precision editing meets algorithmic performance.
          </motion.p>

        </div>
      </section>

      <div
        ref={gallery}
        className="relative box-border flex items-start justify-center h-[250vh] gap-[2vw] overflow-hidden p-[2vw] z-10"
      >
        <div className="flex flex-col gap-[2vw] w-[30%] min-w-[250px] relative top-[-15%]">
          {instagramReels.slice(0, 2).map((src, i) => (
            <div key={i} className="h-[30vw] min-h-[300px] w-full">
              <Card src={src} y={y} />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-[2vw] w-[30%] min-w-[250px] relative top-[-40%]">
          {instagramReels.slice(2, 4).map((src, i) => (
            <div key={i} className="h-[35vw] min-h-[350px] w-full">
              <Card src={src} y={y2} />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-[2vw] w-[30%] min-w-[250px] relative top-[10%]">
          {instagramReels.slice(4, 5).map((src, i) => (
            <div key={i} className="h-[30vw] min-h-[300px] w-full">
              <Card src={src} y={y} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex h-[40vh] items-center justify-center py-8 relative z-10">
        <div className="grid content-start justify-items-center gap-6 text-center">
          <p className="max-w-2xl text-2xl font-medium tracking-tight text-white">
            Ready to elevate your brand presence?
          </p>
          
          <button className="group relative overflow-hidden rounded-full bg-red-500 px-10 py-4 font-semibold text-black transition-all hover:scale-105 hover:bg-red-400">
            <span className="relative z-10 flex items-center gap-2">
              Book a Consultation <ArrowUpRight className="h-5 w-5" />
            </span>
            <div className="absolute inset-0 -translate-x-full bg-white/40 skew-x-12 transition-transform duration-700 group-hover:translate-x-full"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

const Card = ({ src, y }: { src: string; y: any }) => {
  return (
    <motion.div style={{ y }} className="relative w-full h-full rounded-[1vw] overflow-hidden group">
      <div className="relative h-full w-full rounded-[1vw] overflow-hidden group">
        <iframe
          src={src}
          className="absolute inset-0 w-full h-full border-none pointer-events-auto bg-black"
          frameBorder="0"
          scrolling="no"
          allowTransparency={true}
          allow="encrypted-media"
        ></iframe>
      </div>
    </motion.div>
  );
};

export default ParallaxGallery;