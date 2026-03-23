import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FlowerSelector from '../components/FlowerSelector';
import ThreeBouquetViewer from '../components/ThreeBouquetViewer';
import { Sparkles } from 'lucide-react';

export default function Builder() {
  const [bouquet, setBouquet] = useState([]);
  const [recipient, setRecipient] = useState('');
  const [theme, setTheme] = useState('cyberpunk');
  const navigate = useNavigate();

  const handleAddFlower = (flower) => {
    if (bouquet.length >= 10) return; // Limit to 10 flowers
    setBouquet(prev => [...prev, { 
      ...flower, 
      instanceId: Math.random().toString(36).substr(2, 9),
      offsetX: Math.random() * 80 - 40
    }]);
  };

  const handleClear = () => setBouquet([]);

  const themes = [
    { name: 'cyberpunk', label: 'Cyberpunk', color: 'from-pink-500 to-purple-500' },
    { name: 'romantic', label: 'Romantic', color: 'from-rose-500 to-pink-500' },
    { name: 'minimal', label: 'Minimal', color: 'from-gray-500 to-gray-300' },
    { name: 'vintage', label: 'Vintage', color: 'from-amber-500 to-orange-500' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="min-h-screen p-4 md:p-6 pt-24 max-w-7xl mx-auto flex flex-col relative z-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 flex-shrink-0">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 drop-shadow-sm">
            Craft Your Bouquet
          </h2>
          <p className="text-pink-600 mt-2 text-base md:text-lg">Click to pick flora, drag to rotate your bouquet in real-time. ({bouquet.length}/10 flowers)</p>
          <input 
            type="text" 
            placeholder="Recipient's Name (Optional)..." 
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            maxLength={30}
            className="mt-6 px-4 py-3 w-full max-w-sm rounded-xl border border-pink-200 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 text-pink-900 placeholder-pink-400 transition-all shadow-sm"
          />
          <div className="mt-4">
            <label className="block text-sm font-medium text-pink-700 mb-2">Card Theme</label>
            <div className="flex gap-2 flex-wrap">
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTheme(t.name)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    theme === t.name
                      ? 'bg-gradient-to-r ' + t.color + ' text-white shadow-lg'
                      : 'bg-white/50 text-pink-700 hover:bg-white/70'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <button 
          disabled={bouquet.length === 0}
          onClick={() => navigate('/share', { state: { bouquet, recipient, theme } })}
          className="w-full md:w-auto group relative px-6 py-3 rounded-xl text-lg font-bold overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glass hover:bg-white/40"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-200 to-rose-200 opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
          <span className="flex items-center justify-center gap-2 relative z-10 text-pink-900">
            Proceed to Share
            <Sparkles className="w-5 h-5" />
          </span>
        </button>
      </div>

      <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-8 flex-grow pb-8">
        <div className="w-full lg:w-1/3 glass-dark rounded-3xl p-6 overflow-y-auto border border-pink-200 h-[40vh] lg:h-full lg:min-h-[600px] flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-pink-200 pb-4">
             <h3 className="text-xl font-semibold text-pink-900">Digital Flora</h3>
             <button onClick={handleClear} className="text-sm text-red-400 hover:text-red-500 hover:underline">Clear Vase</button>
          </div>
          <div className="flex-grow overflow-y-auto pr-2">
             <FlowerSelector onAdd={handleAddFlower} />
          </div>
        </div>
        
        <div className="w-full lg:w-2/3 glass rounded-3xl border border-pink-200 shadow-[0_0_40px_rgba(255,105,180,0.1)] overflow-hidden relative h-[50vh] lg:h-full lg:min-h-[600px]">
          {bouquet.length === 0 ? (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
               <p className="text-pink-400 font-light text-xl animate-pulse text-center px-4">Your vase is empty...</p>
             </div>
          ) : (
             <ThreeBouquetViewer bouquet={bouquet} />
          )}
        </div>
      </div>
    </motion.div>
  );
}
