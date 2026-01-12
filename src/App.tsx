import { Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import Menu from './pages/Menu';
import { BoardingPassFooter } from './components/BoardingPassFooter'; // Import the footer

function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen"> 
      {/* Wrapper to ensure footer stays at bottom if content is short */}
      
      <div className="flex-grow">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
        </Routes>
      </div>

      {/* The Footer stays outside Routes, so it is always visible */}
      <BoardingPassFooter />
      
    </div>
  );
}

export default App;