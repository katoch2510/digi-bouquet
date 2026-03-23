import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Background from './components/Background';
import Landing from './pages/Landing';
import Builder from './pages/Builder';
import Share from './pages/Share';
import View from './pages/View';

function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen text-pink-900 relative font-sans overflow-hidden">
      <Background />
      <div className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/share" element={<Share />} />
            <Route path="/view" element={<View />} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}
export default App;
