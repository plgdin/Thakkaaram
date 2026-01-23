import { Plane } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-transparent pointer-events-none">
      {/* Logo Link */}
      <Link 
        to="/" 
        // Updated text to red and border for definition against the white background
        className="pointer-events-auto flex items-center gap-2 text-red-700 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all border border-red-50"
      >
        <Plane className="w-5 h-5 text-red-600" />
        <span className="font-bold font-serif tracking-wide text-red-700">THAKKAARAM</span>
      </Link>

      {/* Right Actions */}
      <div className="pointer-events-auto flex gap-4">
        <Link 
          to="/menu" 
          // Updated default text to red
          className="font-bold text-red-700 hover:text-white hover:bg-red-700 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full transition-all shadow-sm border border-red-50"
        >
          Menu
        </Link>
        <button 
          // Kept the "Book Seat" button as a solid red block for high visibility
          className="font-bold text-white bg-red-700 px-5 py-2 rounded-full shadow-lg hover:bg-red-800 transition-colors"
        >
          Book Seat
        </button>
      </div>
    </nav>
  );
};