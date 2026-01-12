import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
// Ensure you have a plane.png in src/assets/
import planeImg from "../assets/plane.png";

export const PlaneHero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax effects based on scroll
  const planeY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const cloudX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <div 
      ref={ref} 
      className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-sky-300 to-white"
    >
      {/* Background Clouds (Decorative) */}
      <motion.div 
        style={{ x: cloudX }}
        className="absolute top-20 left-10 opacity-40 text-9xl text-white pointer-events-none"
      >
        ☁️
      </motion.div>
      <motion.div 
        style={{ x: cloudX }}
        className="absolute top-40 right-20 opacity-60 text-9xl text-white pointer-events-none"
      >
        ☁️
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        
        {/* Animated Text */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-4 font-serif">
            Thakkaaram
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 italic">
            Dining at 30,000 feet, grounded in Trivandrum.
          </p>
        </motion.div>

        {/* THE PLANE ANIMATION */}
        <motion.div
          style={{ y: planeY }}
          initial={{ x: "100vw", scale: 0.5, rotate: -5 }} // Start off-screen right
          animate={{ x: 0, scale: 1, rotate: 0 }}          // Fly to center
          transition={{ 
            type: "spring", 
            stiffness: 50, 
            damping: 20, 
            duration: 2.5 
          }}
          className="w-full max-w-3xl"
        >
          {/* Replace src with your actual plane image path */}
          <img 
            src={planeImg} 
            alt="Thakkaaram Plane" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </div>
  );
};