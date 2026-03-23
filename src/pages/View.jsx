import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingElement from '../components/FloatingElement';

const ThreeBouquetViewer = React.lazy(() => import('../components/ThreeBouquetViewer'));

export default function View() {
  const [searchParams] = useSearchParams();
  const dataParam = searchParams.get('data');
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  useEffect(() => {
    if (dataParam) {
      try {
        // ✅ decode base64 compressed data
        const decompressed = decodeURIComponent(escape(atob(dataParam)));
        const decoded = JSON.parse(decompressed);
        setData(decoded);
      } catch(e) {
        console.error("Failed to decode bouquet link", e);
      }
    }
  }, [dataParam]);

  const themes = {
    cyberpunk: 'bg-black/80 border-neonPink text-neonPink font-mono shadow-[0_0_50px_#ff00ff]',
    romantic: 'bg-pink-100/90 border-pink-400 text-pink-900 font-serif shadow-[0_0_50px_rgba(255,105,180,0.5)]',
    minimal: 'bg-white/40 border-pink-200 text-pink-900 font-sans backdrop-blur-md',
    vintage: 'bg-amber-900/80 border-amber-600 text-amber-100 font-serif sepia shadow-2xl'
  };

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-pink-900 relative z-10 p-6 text-center">
         <h1 className="text-4xl font-bold text-red-500 mb-4">404</h1>
         <p className="text-pink-600">Invalid or corrupted bouquet link.</p>
         <button onClick={() => navigate('/')} className="mt-8 px-6 py-2 border border-pink-300 rounded-full hover:bg-pink-100">Return Home</button>
      </div>
    );
  }

  const { bouquet, message, theme, recipient } = data;
  const currentThemeClasses = themes[theme] || themes['minimal'];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10 w-full">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
         <FloatingElement delay={0} size="sm" color="pink" initialPosition={{x: '10vw', y: '20vh'}} />
         {!isMobile && <FloatingElement delay={2} size="md" color="purple" initialPosition={{x: '80vw', y: '15vh'}} />}
      </div>

      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-6xl font-black mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 drop-shadow-sm p-2 z-20 relative pointer-events-none">
          You received a digital bouquet!
        </h1>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: "spring", delay: 0.5 }}
        className={`w-[90%] md:max-w-md lg:max-w-lg aspect-[3/4.5] rounded-3xl flex flex-col items-center justify-start text-center border leading-relaxed border-2 relative overflow-hidden ${currentThemeClasses}`}
      >
        <div className="absolute inset-0 z-0 opacity-90 pointer-events-auto">
           <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center z-10"><div className="text-pink-600">Loading bouquet...</div></div>}>
             <ThreeBouquetViewer bouquet={bouquet} isSharePage={true} />
           </Suspense>
        </div>
        
        <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-white/80 via-white/40 to-transparent z-10 pointer-events-none" />

        <div className="z-20 w-full p-8 mt-4 pointer-events-none">
          {recipient && <h3 className="text-3xl md:text-4xl italic font-bold text-pink-900 mb-4 drop-shadow-sm opacity-90">Dear {recipient},</h3>}
          <p className="text-2xl md:text-4xl whitespace-pre-wrap drop-shadow-md text-pink-950 font-bold leading-relaxed text-balance">
            {message}
          </p>
        </div>

      </motion.div>

      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={() => navigate('/')} 
        className="mt-12 px-8 py-3 rounded-full text-lg font-bold border-2 border-neonPink text-neonPink hover:bg-neonPink hover:text-white transition-all shadow-[0_0_20px_rgba(255,51,133,0.3)] z-20 relative"
      >
        Create your own bouquet
      </motion.button>
    </div>
  );
}
