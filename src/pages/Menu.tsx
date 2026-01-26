import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { menuCategories } from "../data/menuData";
import { ArrowLeft } from "lucide-react";

export const Menu = () => {
  return (
    <div className="min-h-screen bg-white py-12 px-4 md:px-8">
      <div className="max-w-5xl mx-auto mb-12 flex items-center gap-4">
        <Link to="/" className="p-3 bg-white rounded-full shadow-md border border-red-100 hover:bg-red-50 group transition-colors">
          <ArrowLeft className="text-[#E21B24] w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-[#E21B24] font-serif">In-Flight Menu</h1>
          <p className="text-gray-500 font-bold uppercase tracking-tight">Class: First Class</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-16">
        {menuCategories.map((category) => (
          <section key={category.id}>
            <div className="mb-8 border-b-2 border-[#E21B24] pb-2 inline-block pr-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{category.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.items.map((item) => (
                /* FIX: Changed div to motion.div and added hover animations 
                  This matches the "raise and straighten" feel of the home page.
                */
                <motion.div 
                  key={item.id} 
                  initial={{ rotate: -1, y: 0 }}
                  whileHover={{ 
                    rotate: 0, 
                    y: -8, 
                    scale: 1.02,
                    boxShadow: "0 20px 25px -5px rgba(226, 27, 36, 0.1), 0 10px 10px -5px rgba(226, 27, 36, 0.04)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white rounded-2xl overflow-hidden border border-red-50 shadow-md transition-all flex flex-col md:flex-row group cursor-pointer"
                >
                  <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6 md:w-3/5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#E21B24] mb-2 uppercase">{item.name}</h3>
                      <p className="text-sm text-gray-600 leading-tight">{item.description}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">{item.price}</span>
                      <button className="px-4 py-2 bg-[#E21B24] text-white text-sm font-bold rounded-lg hover:bg-[#c1171f] transition-colors">
                        Add to Tray
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Menu;