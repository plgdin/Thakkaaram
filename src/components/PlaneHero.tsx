import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import planeImg from "../assets/planephoto.png";

export const PlaneHero = () => {
  const ref = useRef<HTMLDivElement>(null);

  // --- DECOUPLED SPEED TUNING ---
  const PLANE_DURATION = 6.0;   // Reverted to original slower speed
  const CURTAIN_DURATION = 4.0; // Kept at the faster sweep speed
  const ROPE_DELAY = 0.3;     

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden bg-white">
      
      {/* THE WEBSITE REVEAL (Solid Light Red) */}
      <motion.div
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ 
          duration: CURTAIN_DURATION, // Faster sweep for the page
          delay: ROPE_DELAY, 
          ease: "easeOut" 
        }}
        className="absolute top-0 right-0 h-full bg-red-50 overflow-hidden z-30"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <motion.div style={{ y: textY }}>
            <h1 className="text-6xl md:text-9xl font-bold text-[#E21B24] mb-6 font-serif drop-shadow-md">
              Thakkaaram
            </h1>
            <p className="text-xl md:text-3xl text-[#E21B24] italic font-light tracking-wide">
              Royal Dining at 30,000 feet,<br/> grounded in Trivandrum.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* --- THE PLANE & ROPE --- */}
      <motion.div 
        className="absolute top-1/2 w-[150vw] h-fit flex flex-row-reverse items-center z-20 pointer-events-none"
        initial={{ x: "100vw", y: "-50%" }}
        animate={{ x: "-150vw" }}
        transition={{ 
          duration: PLANE_DURATION, // Slower glide for the plane
          ease: "easeOut" 
        }}
      >
          {/* THE ROPE - Crimson Red with low opacity */}
          <div className="h-0.5 w-full bg-[#E21B24]/30" />

          {/* THE RING - Crimson Red Border */}
          <div className="w-5 h-20 border-4 border-[#E21B24] rounded-full bg-white shadow-xl relative z-40 ml-[-130px] flex-shrink-0" />

          {/* THE PLANE */}
          <div className="relative z-50 flex justify-center items-center">
              <img 
                src={planeImg} 
                className="w-[450px] max-w-none h-auto object-contain"
                style={{ transform: 'scale(0.56)' }}
                alt="Thakkaaram Flight"
              />
          </div>
      </motion.div>

      {/* Background Hint */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <p className="text-[#E21B24] text-xs tracking-[0.3em] uppercase animate-pulse">
          Arrival in Progress...
        </p>
      </div>
    </div>
  );
};