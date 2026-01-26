import { Plane } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-transparent pointer-events-none">
      <Link 
        to="/" 
        className="pointer-events-auto flex items-center gap-2 text-red-600 bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all border border-red-100"
      >
        <Plane className="w-5 h-5" />
        <span className="font-bold font-serif tracking-wide">THAKKAARAM</span>
      </Link>

      <div className="pointer-events-auto flex gap-4">
        <Link 
          to="/menu" 
          className="font-bold text-red-600 hover:text-white hover:bg-red-600 bg-white px-4 py-2 rounded-full transition-all shadow-sm border border-red-100"
        >
          Menu
        </Link>
        <button className="font-bold text-white bg-red-600 px-5 py-2 rounded-full shadow-lg hover:bg-red-700 transition-colors">
          Book Seat
        </button>
      </div>
    </nav>
  );
};