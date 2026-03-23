import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Share() {
  const [message, setMessage] = useState("Wishing you all the best in the universe.");
  const [theme, setTheme] = useState('cyberpunk');
  const [isRevealing, setIsRevealing] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [typedMessage, setTypedMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const bouquet = location.state?.bouquet || [];
  const initialRecipient = location.state?.recipient || '';
  const [recipient, setRecipient] = useState(initialRecipient);

  useEffect(() => {
    let currentLength = 0;
    setTypedMessage("");
    const interval = setInterval(() => {
      if (currentLength < message.length) {
        setTypedMessage(prev => prev + message.charAt(currentLength));
        currentLength++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [message]);

  const themes = {
    cyberpunk: 'bg-black/80 border-neonPink text-neonPink font-mono shadow-[0_0_30px_#ff00ff]',
    romantic: 'bg-rose-950/80 border-rose-500 text-rose-200 font-serif shadow-[0_0_30px_#f43f5e]',
    minimal: 'bg-white/10 border-white text-white font-sans backdrop-blur-md',
    vintage: 'bg-amber-900/80 border-amber-600 text-amber-100 font-serif sepia shadow-xl'
  };

  const currentThemeClasses = themes[theme];

  const handleReveal = () => {
    setIsRevealing(true);
    setTimeout(() => {
      // Serialize app state into URL
      const shareData = { bouquet, message, theme, recipient };
      const base64Encoded = window.btoa(encodeURIComponent(JSON.stringify(shareData)));
      const url = `${window.location.origin}/view?data=${encodeURIComponent(base64Encoded)}`;
      setGeneratedLink(url);
    }, 3500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 py-24 pt-24 md:p-8 flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-12 max-w-7xl mx-auto relative z-10"
    >
      <AnimatePresence>
        {isRevealing && !generatedLink && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black flex items-center justify-center px-4">
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: [0.5, 1.2, 1], opacity: 1 }} transition={{ duration: 2, ease: "easeInOut" }} className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-neonPink blur-[100px] opacity-40 absolute" />
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 }} className="z-10 text-center">
              <CheckCircle2 className="w-16 h-16 md:w-24 md:h-24 text-neonPink mx-auto mb-6 drop-shadow-[0_0_20px_#ff00ff]" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Bouquet Ready</h2>
              <p className="text-neonPink text-lg md:text-xl tracking-widest uppercase">Generating quantum link...</p>
            </motion.div>
          </motion.div>
        )}
        
        {generatedLink && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center px-6">
             <CheckCircle2 className="w-20 h-20 text-green-400 mb-6 drop-shadow-[0_0_30px_#4ade80]" />
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center drop-shadow-lg">Bouquet Transported!</h2>
             <p className="text-gray-300 mb-4 text-center max-w-md">Your digital bouquet is encapsulated inside this secure URL. Copy it and send it to anyone, anywhere.</p>
             <div className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/20 max-w-2xl w-full shadow-2xl glass">
                <input readOnly value={generatedLink} className="bg-transparent text-white w-full outline-none font-mono text-sm sm:text-base px-2" />
                <button 
                  onClick={() => { navigator.clipboard.writeText(generatedLink); alert("URL Copied to clipboard!"); }} 
                  className="px-6 py-3 bg-neonPink text-white font-bold rounded-xl hover:bg-pink-600 transition-colors shadow-[0_0_15px_#ff00ff]"
                >
                  Copy
                </button>
             </div>
             <button onClick={() => navigate('/')} className="mt-12 px-6 py-2 border border-white/20 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors">
               Return Home
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md glass-dark rounded-3xl p-6 md:p-8 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 neon-text-purple text-center md:text-left">Personalize Details</h2>
        
        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-2 font-medium uppercase tracking-wide">To (Recipient)</label>
          <input type="text" value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-white focus:border-neonPink outline-none transition-all duration-300 hover:bg-white/10" placeholder="e.g. Someone Special" />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-2 font-medium uppercase tracking-wide">Message</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-white/5 border border-white/20 rounded-xl p-4 text-white focus:border-neonPink outline-none transition-all duration-300 hover:bg-white/10" rows="3" />
        </div>

        <div className="mb-8">
          <label className="block text-sm text-gray-400 mb-2 font-medium uppercase tracking-wide">Card Theme</label>
          <div className="grid grid-cols-2 gap-3">
            {Object.keys(themes).map(t => (
              <button key={t} onClick={() => setTheme(t)} className={`p-3 rounded-lg border capitalize transition-all duration-300 ${theme === t ? 'border-neonPink bg-neonPink/20 text-white shadow-[0_0_15px_rgba(255,0,255,0.3)]' : 'border-white/20 text-gray-400 hover:border-white/50 hover:bg-white/5'}`}>{t}</button>
            ))}
          </div>
        </div>

        <button onClick={handleReveal} className="w-full group relative px-6 py-4 rounded-xl text-lg font-bold overflow-hidden transition-all duration-300 bg-white text-black hover:shadow-[0_0_40px_rgba(255,0,255,0.6)] hover:scale-105 active:scale-95">
          <span className="flex items-center justify-center gap-2 relative z-10">Send Bouquet <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
          <div className="absolute inset-0 bg-gradient-to-r from-neonPink to-neonPurple opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </button>
      </div>

      <div className="w-full max-w-xl">
        <h3 className="text-lg md:text-xl text-gray-400 mb-4 text-center font-light uppercase tracking-widest">Live Preview</h3>
        <motion.div layout className={`w-full aspect-[3/4] rounded-2xl p-6 md:p-8 flex flex-col items-center justify-start text-center border-2 transition-all duration-500 relative overflow-hidden ${currentThemeClasses}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
          <div className="z-10 mt-8 mb-4 w-full">
            {recipient && <h3 className="text-2xl md:text-3xl font-bold italic mb-4 opacity-90 drop-shadow-md">Dear {recipient},</h3>}
            <p className="text-xl md:text-2xl leading-relaxed whitespace-pre-wrap drop-shadow-md">
              {typedMessage}<span className="animate-pulse inline-block ml-1 opacity-70">|</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1 mt-auto pb-8">
            {bouquet.length > 0 ? (
              bouquet.map((item, idx) => {
                let safeImage = item.image;
                if (!safeImage) {
                   if (item.color === 'yellow') safeImage = '/flowers/sunflower.png';
                   else if (item.color === 'purple' || item.color === 'blue') safeImage = '/flowers/blue_orchid.png';
                   else if (item.color === 'white') safeImage = '/flowers/white_lily.png';
                   else safeImage = '/flowers/red_rose.png';
                }
                return (
                  <img key={idx} src={safeImage} alt={item.name || "Flower"} className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-lg origin-bottom inline-block" style={{ transform: `rotate(${(Math.random() - 0.5) * 40}deg)` }} />
                );
              })
            ) : (
              <span className="text-4xl md:text-6xl text-gray-300 opacity-50 grayscale">🌸</span>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
