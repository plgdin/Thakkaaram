import { PlaneHero } from "../components/PlaneHero";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <main className="bg-slate-50">
      <PlaneHero />

      {/* Story Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto space-y-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center gap-10"
        >
          <div className="md:w-1/2">
             <div className="h-64 bg-slate-300 rounded-lg overflow-hidden shadow-lg">
                {/* Place a photo of the restaurant Interior here */}
                <img src="https://placehold.co/600x400?text=Interior+Shot" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4 text-slate-800">The Journey Begins</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Step inside our restored aviation marvel. What started as a dream to bring the skies to the plate has become Trivandrum's most iconic dining destination.
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center bg-white p-12 rounded-2xl shadow-xl border border-slate-100"
        >
          <h2 className="text-4xl font-bold mb-6 text-slate-800">Ready to Board?</h2>
          <p className="mb-8 text-slate-600">Experience the Malabar flavors that fly high.</p>
          <Link 
            to="/menu"
            className="inline-block bg-sky-900 text-white text-xl px-10 py-4 rounded-full font-bold hover:bg-sky-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View Flight Menu
          </Link>
        </motion.div>
      </section>
    </main>
  );
};