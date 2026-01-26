import { PlaneHero } from "../components/PlaneHero";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import interiorImg from "../assets/interiorshot.jpg";

export const Home = () => {
  return (
    <main className="bg-white overflow-x-hidden">
      <PlaneHero />

      <section className="py-20 px-6 max-w-4xl mx-auto space-y-20 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center gap-10"
        >
          <div className="md:w-1/2">
             {/* - Initial: Tilted left (-2deg)
                - Hover: Rotates right to 0, moves up (y: -12), and scales (1.05)
                - Transition: Handles both hover and return smoothly
             */}
             <motion.div 
                initial={{ rotate: -2, y: 0, scale: 1 }}
                whileHover={{ 
                  rotate: 0, 
                  y: -12, 
                  scale: 1.05,
                  boxShadow: "0 25px 50px -12px rgba(226, 27, 36, 0.25)" // Deep crimson-tinted shadow
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 20 
                }}
                className="h-64 bg-red-50 rounded-lg overflow-hidden shadow-xl border-2 border-[#E21B24] cursor-pointer"
             >
                <img 
                  src={interiorImg} 
                  alt="Thakkaaram Interior" 
                  className="w-full h-full object-cover" 
                />
             </motion.div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4 text-[#E21B24]">The Journey Begins</h2>
            <p className="text-gray-700 text-lg leading-relaxed font-medium">
              Step inside our restored aviation marvel. What started as a dream to bring the skies to the plate has become Trivandrum's most iconic dining destination.
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center bg-white p-12 rounded-2xl shadow-2xl border-2 border-red-100 relative overflow-hidden"
        >
            <h2 className="text-4xl font-bold mb-6 text-[#E21B24]">Ready to Board?</h2>
            <p className="mb-8 text-gray-600">Experience the Malabar flavors that fly high.</p>
            <Link 
                to="/menu"
                className="inline-block bg-[#E21B24] text-white text-xl px-10 py-4 rounded-full font-bold hover:bg-[#c1171f] transition-all shadow-lg transform hover:-translate-y-1"
            >
                View Flight Menu
            </Link>
        </motion.div>
      </section>
    </main>
  );
};