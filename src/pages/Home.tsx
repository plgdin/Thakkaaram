import { PlaneHero } from "../components/PlaneHero";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    // Background updated to white to match your theme
    <main className="bg-white overflow-x-hidden">
      
      {/* The New Animation Hero */}
      <PlaneHero />

      {/* Story Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-20 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center gap-10"
        >
          <div className="md:w-1/2">
             <div className="h-64 bg-red-50 rounded-lg overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500 border border-red-100">
                {/* Placeholder for Interior Shot */}
                <img src="https://placehold.co/600x400?text=Interior+Shot" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="md:w-1/2">
            {/* Heading updated to your primary red */}
            <h2 className="text-3xl font-bold mb-4 text-red-700">The Journey Begins</h2>
            {/* Text updated to red with slightly lower opacity for readability */}
            <p className="text-red-700/80 text-lg leading-relaxed">
              Step inside our restored aviation marvel. What started as a dream to bring the skies to the plate has become Trivandrum's most iconic dining destination.
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center bg-white p-12 rounded-2xl shadow-xl border border-red-100 relative overflow-hidden"
        >
            {/* Top decoration changed to red */}
            <div className="absolute top-0 left-0 w-full h-2 bg-red-700"></div>

            {/* CTA Heading updated to red */}
            <h2 className="text-4xl font-bold mb-6 text-red-700">Ready to Board?</h2>
            <p className="mb-8 text-red-700/70">Experience the Malabar flavors that fly high.</p>
            <Link 
                to="/menu"
                // Button updated to use the red/white palette
                className="inline-block bg-red-700 text-white text-xl px-10 py-4 rounded-full font-bold hover:bg-red-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
                View Flight Menu
            </Link>
        </motion.div>
      </section>
    </main>
  );
};