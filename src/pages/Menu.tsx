import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { menuCategories } from "../data/menuData";
import { ArrowLeft } from "lucide-react"; // We use the icon library you already have installed

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15 // This creates the sequential "loading" effect
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export const Menu = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      
      {/* Header / Navigation */}
      <div className="max-w-5xl mx-auto mb-12 flex items-center gap-4">
        <Link to="/" className="p-3 bg-white rounded-full shadow-md hover:bg-sky-50 transition-colors">
          <ArrowLeft className="text-sky-900 w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-sky-900 font-serif">In-Flight Menu</h1>
          <p className="text-slate-500">Delicacies served at 30,000ft (conceptually)</p>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="max-w-5xl mx-auto space-y-16">
        {menuCategories.map((category) => (
          <section key={category.id}>
            {/* Category Title with an underlining animation */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-8 border-b-2 border-sky-200 pb-2 inline-block pr-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">{category.title}</h2>
            </motion.div>

            {/* Grid of Food Items */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {category.items.map((item) => (
                <motion.div 
                  key={item.id} 
                  variants={itemVariants}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row group"
                >
                  {/* Image Side */}
                  <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Text Side */}
                  <div className="p-6 md:w-3/5 flex flex-col justify-between relative">
                    {/* Decorative Stamp */}
                    <div className="absolute top-4 right-4 opacity-10 rotate-12">
                      <div className="border-2 border-sky-900 rounded-full w-12 h-12 flex items-center justify-center text-[10px] font-bold text-sky-900">
                        PREMIUM
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">{item.name}</h3>
                      <p className="text-sm text-slate-500 line-clamp-3">{item.description}</p>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold text-sky-700">{item.price}</span>
                      <button className="px-4 py-2 bg-sky-900 text-white text-sm rounded-lg hover:bg-sky-700 transition-colors">
                        Add to Tray
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>
        ))}
      </div>

      {/* Footer Note */}
      <footer className="mt-20 text-center text-slate-400 text-sm">
        <p>© 2026 Thakkaaram Air. Cabin Crew prepared.</p>
      </footer>
    </div>
  );
};

export default Menu;