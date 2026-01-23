import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import planeImg from "../assets/planephoto.png";

export const PlaneHero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const planeControls = useAnimation();
  const [animationStage, setAnimationStage] = useState<"hidden" | "approach" | "pulling" | "done">("hidden");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const sequence = async () => {
      // 1. Initial wait
      await new Promise(r => setTimeout(r, 800));
      
      setAnimationStage("approach");

      // 2. APPROACH: Plane slides in and hooks the ring.
      // Adjusted Y to -110 to reach the bottom of the 29.5vh rope. [cite: 388, 395]
      await planeControls.start({
        opacity: [0, 1],
        x: [1000, 0],   
        y: [300, -110],  
        rotate: 0,      
        scale: 0.56,      
        transition: { 
          duration: 3.0,  
          ease: "easeOut" 
        }
      });

      // Brief pause to visually 'hook' the ring
      await new Promise(r => setTimeout(r, 150));
      setAnimationStage("pulling");
      
      // 3. THE PULL: Parent moves, Plane stays locked in place relative to the parent. [cite: 390, 395]
      await Promise.all([
        controls.start({ 
          height: "100%",
          transition: { duration: 2.2, ease: [0.4, 0, 0.2, 1] } 
        }),
        planeControls.start({
          y: -110, // Maintain alignment at the new rope height during the drop 
          rotate: 0,
          transition: { duration: 2.2, ease: [0.4, 0, 0.2, 1] } 
        })
      ]);
      
      setAnimationStage("done");
    };

    sequence();
  }, [controls, planeControls]);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden bg-stone-950">
      
      {/* --- THE DEPLOYMENT SHEET (RED CURTAIN) --- [cite: 391] */}
      <motion.div
        initial={{ height: "0%" }}
        animate={controls}
        className="absolute top-0 left-0 w-full bg-gradient-to-b from-red-700 to-stone-50 overflow-hidden z-20"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <motion.div style={{ y: textY }}>
            <h1 className="text-6xl md:text-9xl font-bold text-stone-800 mb-6 font-serif drop-shadow-md">
              Thakkaaram
            </h1>
            <p className="text-xl md:text-3xl text-stone-700 italic font-light tracking-wide">
              Royal Dining at 30,000 feet,<br/> grounded in Trivandrum.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* --- CONSOLIDATED ROPE & PLANE MECHANISM --- [cite: 394] */}
      {animationStage !== "done" && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full flex flex-col items-center overflow-visible z-30 pointer-events-none">
            
            <motion.div 
              className="flex flex-col items-center w-full h-full"
              animate={animationStage === "pulling" ? { y: "100vh" } : { y: 0 }}
              transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }} 
            >
                {/* The Rope Line: Increased height to 29.5vh  */}
                <div className="w-1 h-[29.5vh] bg-stone-400/30 border-l border-stone-800/20 shadow-sm" />

                {/* The Handle (Ring) [cite: 396] */}
                <div className="w-20 h-5 border-4 border-stone-300 rounded-full bg-transparent shadow-2xl relative z-40 mb-[-12px]" />

                {/* THE PLANE [cite: 397, 398] */}
                <div className="relative z-50 flex justify-center items-center">
                    <motion.img 
                      src={planeImg} 
                      initial={{ opacity: 0, x: 1000, y: 300, rotate: 0, scale: 0.56 }}
                      animate={planeControls}
                      className="w-[450px] max-w-none h-auto object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.6)]"
                      style={{ mixBlendMode: 'multiply' }}
                      alt="Thakkaaram Flight"
                    />
                </div>
            </motion.div>
        </div>
      )}

      {/* Background Hint [cite: 399] */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <p className="text-stone-800 text-xs tracking-[0.3em] uppercase animate-pulse">
          Preparing for Arrival...
        </p>
      </div>
    </div>
  );
};