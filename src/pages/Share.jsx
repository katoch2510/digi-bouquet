import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Share() {
  const [message, setMessage] = useState("Wishing you all the best in the universe.");
  const [isRevealing, setIsRevealing] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [typedMessage, setTypedMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const bouquet = location.state?.bouquet || [];
  const initialRecipient = location.state?.recipient || '';
  const initialTheme = location.state?.theme || 'cyberpunk';
  const [recipient, setRecipient] = useState(initialRecipient);
  const [theme, setTheme] = useState(initialTheme);

  // ✨ typing effect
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
    }, 40);

    return () => clearInterval(interval);
  }, [message]);

  const themes = {
    cyberpunk: 'bg-black/80 border-neonPink text-neonPink font-mono shadow-[0_0_30px_#ff00ff]',
    romantic: 'bg-rose-950/80 border-rose-500 text-rose-200 font-serif shadow-[0_0_30px_#f43f5e]',
    minimal: 'bg-white/10 border-white text-white font-sans backdrop-blur-md',
    vintage: 'bg-amber-900/80 border-amber-600 text-amber-100 font-serif sepia shadow-xl'
  };

  const themeOptions = [
    { name: 'cyberpunk', label: 'Cyberpunk', color: 'from-pink-500 to-purple-500' },
    { name: 'romantic', label: 'Romantic', color: 'from-rose-500 to-pink-500' },
    { name: 'minimal', label: 'Minimal', color: 'from-gray-500 to-gray-300' },
    { name: 'vintage', label: 'Vintage', color: 'from-amber-500 to-orange-500' }
  ];

  const currentThemeClasses = themes[theme];

  // 🚀 FINAL FIXED FUNCTION
  const handleReveal = () => {
    setIsRevealing(true);

    setTimeout(() => {
      try {
        const shareData = { bouquet, message, theme, recipient };

        // ✅ compress data using base64
        const jsonString = JSON.stringify(shareData);
        const compressed = btoa(unescape(encodeURIComponent(jsonString)));

        // ✅ clean base URL
        const baseUrl = window.location.origin;

        const url = `${baseUrl}/view?data=${compressed}`;

        console.log("Generated URL:", url);

        // ✅ prevent duplication bug
        setGeneratedLink("");
        setGeneratedLink(url);

      } catch (error) {
        console.error("Error generating link:", error);
      }
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 py-20 md:p-8 flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-12 max-w-7xl mx-auto relative z-10"
    >

      {/* 🔥 Loading Screen */}
      <AnimatePresence>
        {isRevealing && !generatedLink && (
          <motion.div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
            <div className="text-center">
              <CheckCircle2 className="w-16 h-16 text-pink-500 mx-auto mb-4" />
              <h2 className="text-2xl text-white">Generating Link...</h2>
            </div>
          </motion.div>
        )}

        {/* 🔥 Result Screen */}
        {generatedLink && (
          <motion.div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center px-4">
            
            <CheckCircle2 className="w-16 h-16 text-green-400 mb-4" />

            <h2 className="text-2xl text-white mb-6 text-center">
              Bouquet Ready 🎉
            </h2>

            <div className="flex items-center gap-2 bg-white/10 p-3 rounded-lg w-full max-w-md">
              <input
                readOnly
                value={generatedLink}
                className="bg-transparent text-white w-full outline-none text-sm"
              />

              <button
                onClick={() => {
                  navigator.clipboard.writeText(generatedLink);
                  alert("Copied!");
                }}
                className="bg-pink-500 px-4 py-2 rounded text-white"
              >
                Copy
              </button>
            </div>

            <button
              onClick={() => navigate('/')}
              className="mt-6 text-gray-400 hover:text-white"
            >
              Return Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔥 LEFT SIDE FORM */}
      <div className="w-full max-w-md">
        <h2 className="text-xl text-white mb-4">Personalize</h2>

        <input
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient"
          className="w-full p-2 mb-3 rounded"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 mb-3 rounded"
        />

        <div className="mb-4">
          <label className="block text-white mb-2">Card Theme</label>
          <div className="flex gap-2 flex-wrap">
            {themeOptions.map((t) => (
              <button
                key={t.name}
                onClick={() => setTheme(t.name)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  theme === t.name
                    ? 'bg-gradient-to-r ' + t.color + ' text-white shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleReveal}
          className="w-full bg-white text-black p-3 rounded font-bold"
        >
          Send Bouquet
        </button>
      </div>

      {/* 🔥 RIGHT SIDE PREVIEW */}
      <div className="w-full max-w-md">
        <h3 className="text-white mb-2">Preview</h3>

        <div className={`p-6 rounded-xl border ${currentThemeClasses}`}>
          {recipient && <h3 className="text-lg mb-2">Dear {recipient},</h3>}
          <p>{typedMessage}</p>
        </div>
      </div>

    </motion.div>
  );
}