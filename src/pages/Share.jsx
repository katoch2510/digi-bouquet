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
      // ✅ CLEAN ENCODING (NO btoa, NO double encoding)
      const shareData = { bouquet, message, theme, recipient };

      const encoded = encodeURIComponent(JSON.stringify(shareData));

      const url = `${window.location.origin}/view?data=${encoded}`;

      console.log("Generated URL:", url); // 🔥 debug

      setGeneratedLink(url);
    }, 2000); // ⏱️ reduced delay for performance
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 py-24 md:p-8 flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-12 max-w-7xl mx-auto relative z-10"
    >
      <AnimatePresence>
        {isRevealing && !generatedLink && (
          <motion.div className="fixed inset-0 z-50 bg-black flex items-center justify-center px-4">
            <div className="text-center">
              <CheckCircle2 className="w-16 h-16 text-neonPink mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-2">Bouquet Ready</h2>
              <p className="text-neonPink">Generating link...</p>
            </div>
          </motion.div>
        )}
        
        {generatedLink && (
          <motion.div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center px-6">
             <CheckCircle2 className="w-20 h-20 text-green-400 mb-6" />
             <h2 className="text-3xl font-bold text-white mb-8 text-center">Bouquet Ready!</h2>

             <div className="flex gap-2 items-center bg-white/5 p-3 rounded-xl border border-white/20 w-full max-w-lg">
                <input readOnly value={generatedLink} className="bg-transparent text-white w-full outline-none text-sm px-2" />
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(generatedLink);
                    alert("Copied!");
                  }} 
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg"
                >
                  Copy
                </button>
             </div>

             <button onClick={() => navigate('/')} className="mt-6 text-gray-400">
               Return Home
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UI SAME AS BEFORE */}
      <div className="w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-white">Personalize</h2>

        <input value={recipient} onChange={(e)=>setRecipient(e.target.value)} placeholder="Recipient" className="w-full p-2 mb-3" />

        <textarea value={message} onChange={(e)=>setMessage(e.target.value)} className="w-full p-2 mb-3"/>

        <button onClick={handleReveal} className="w-full bg-white text-black p-3 rounded">
          Send Bouquet
        </button>
      </div>

    </motion.div>
  );
}