import { Plane, MapPin, Facebook, Instagram, QrCode } from "lucide-react";

export const BoardingPassFooter = () => {
  return (
    // Background updated to the darkest red
    <footer className="bg-red-950 pt-20 pb-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* THE BOARDING PASS CONTAINER */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
          
          {/* Left Side (Main Ticket) */}
          <div className="flex-1 p-6 md:p-8 border-b-2 md:border-b-0 md:border-r-2 border-dashed border-red-100 relative">
            {/* Cutout notches decoration - must match the darkest footer background  */}
            <div className="absolute -left-3 top-1/2 w-6 h-6 bg-red-950 rounded-full hidden md:block transform -translate-y-1/2"></div>
            <div className="absolute -right-3 top-1/2 w-6 h-6 bg-red-950 rounded-full hidden md:block transform -translate-y-1/2"></div>

            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-red-700 font-serif text-2xl font-bold flex items-center gap-2">
                  <Plane className="w-6 h-6" /> THAKKAARAM AIR
                </h3>
                <p className="text-red-400 text-xs tracking-widest uppercase mt-1">First Class Dining</p>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-xs text-red-400 uppercase">Flight No.</p>
                <p className="text-xl font-mono font-bold text-red-800">TK-2026</p>
              </div>
            </div>

            {/* Route Info */}
            <div className="flex justify-between items-center mb-8 bg-red-50 p-4 rounded-xl">
              <div className="text-center">
                <span className="text-3xl font-bold text-red-800">HUNGER</span>
                <p className="text-xs text-red-500">Origin</p>
              </div>
              <div className="flex-1 px-4 flex flex-col items-center">
                <Plane className="w-5 h-5 text-red-400 rotate-90" />
                <div className="w-full h-0.5 bg-red-200 mt-1 relative">
                  <div className="absolute w-1 h-1 bg-red-400 rounded-full left-0 -top-0.5"></div>
                  <div className="absolute w-1 h-1 bg-red-400 rounded-full right-0 -top-0.5"></div>
                </div>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-red-800">SATISFACTION</span>
                <p className="text-xs text-red-500">Destination</p>
              </div>
            </div>

            {/* Flight Details (Footer Data) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-red-400 uppercase mb-1">Gate (Address)</p>
                <p className="text-sm font-bold text-red-700 flex items-start gap-1">
                  <MapPin className="w-4 h-4 mt-0.5 text-red-600" /> 
                  Trivandrum, Kerala
                </p>
              </div>
              <div>
                <p className="text-xs text-red-400 uppercase mb-1">Boarding Time</p>
                <p className="text-sm font-bold text-red-700">11:00 AM - 11:00 PM</p>
              </div>
              <div>
                <p className="text-xs text-red-400 uppercase mb-1">Date</p>
                <p className="text-sm font-bold text-red-700">Daily</p>
              </div>
              <div>
                <p className="text-xs text-red-400 uppercase mb-1">Connect</p>
                <div className="flex gap-2">
                  <a href="#" className="p-1 bg-red-50 rounded hover:bg-red-100 transition-colors text-red-700"><Facebook size={16} /></a>
                  <a href="#" className="p-1 bg-red-50 rounded hover:bg-red-100 transition-colors text-red-700"><Instagram size={16} /></a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side (Stub) - Deep Red  */}
          <div className="w-full md:w-48 bg-red-900 p-6 md:p-8 flex flex-row md:flex-col justify-between items-center md:items-center text-white relative">
            <div className="text-center">
              <p className="text-xs text-red-200 uppercase mb-1">Seat</p>
              <p className="text-3xl font-bold">4A</p>
            </div>
            
            {/* Decorative Barcode area */}
            <div className="flex flex-col items-center gap-2 opacity-80">
              <QrCode className="w-16 h-16" />
              <p className="text-[10px] tracking-widest font-mono text-red-200">SCAN_MENU</p>
            </div>

            <div className="text-[10px] text-red-300 text-center">
              &copy; 2026 Thakkaaram
            </div>
          </div>
        </div>
        
        <p className="text-center text-white/40 text-sm mt-8 opacity-70">
          Have a pleasant flight and a delicious meal.
        </p>
      </div>
    </footer>
  );
};