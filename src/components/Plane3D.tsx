import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export const PlaneAnimationTool = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [rotation, setRotation] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // Track coordinates for the UI overlay
  useEffect(() => {
    const unsubX = x.on("change", (v) => setCoords(prev => ({ ...prev, x: Math.round(v) })));
    const unsubY = y.on("change", (v) => setCoords(prev => ({ ...prev, y: Math.round(v) })));
    return () => { unsubX(); unsubY(); };
  }, [x, y]);

  return (
    <div className="fixed inset-0 z-[100] bg-stone-900/20 pointer-events-none">
      {/* Control Panel: Record these values for your animation stages */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-black/90 text-white p-6 rounded-2xl font-mono pointer-events-auto border border-white/10 shadow-2xl">
        <h3 className="text-red-500 mb-2">ANIMATION DEBUGGER</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <p>X: <span className="text-green-400">{coords.x}px</span></p>
          <p>Y: <span className="text-green-400">{coords.y}px</span></p>
          <p className="col-span-2">Rotate: 
            <input 
              type="range" min="-180" max="180" value={rotation} 
              onChange={(e) => setRotation(parseInt(e.target.value))}
              className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer mt-2"
            />
            <span className="text-green-400 block mt-1">{rotation}°</span>
          </p>
        </div>
        <p className="text-[10px] text-stone-500 mt-4 italic">Drag plane to move. Use slider to bank/tilt.</p>
      </div>

      <motion.img
        src="/planephoto.png" // Use your uploaded PNG
        drag
        dragMomentum={false}
        style={{ x, y, rotate: rotation }}
        className="w-[450px] cursor-grab active:cursor-grabbing pointer-events-auto select-none"
        draggable={false} // Prevents default browser ghost image
      />
    </div>
  );
};