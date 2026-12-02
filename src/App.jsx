import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Archive from './components/Archive';
import './App.css';
import './index.css';
import PixelRoom from './components/PixelRoom';

// Helper component to ensure page starts at the top when navigating
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen antialiased">
        <Routes>
          {/* Main Portfolio Route */}
          <Route path="/" element={
            <PixelRoom />
          } />

          {/* Archive Page Route */}
          <Route path="/archive" element={<Archive />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
