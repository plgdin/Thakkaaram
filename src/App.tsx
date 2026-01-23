import { Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { BoardingPassFooter } from './components/BoardingPassFooter';
import { Navbar } from './components/Navbar';
import { Leva } from 'leva'; // Import Leva to handle the UI

function App() {
  const location = useLocation();
  
  return (
    <div className="flex flex-col min-h-screen font-sans"> 
      
      {/* 1. Developer Panel (Remove this before you launch) */}
      <Leva collapsed={false} />

      {/* 2. Global Navbar */}
      <Navbar />

      <div className="flex-grow">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </div>

      <BoardingPassFooter />
      
    </div>
  );
}

export default App;