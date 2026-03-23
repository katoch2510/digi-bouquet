import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PreviewCanvas({ bouquet, onRemove }) {
  const constraintsRef = useRef(null);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-3xl flex items-end justify-center pb-10" ref={constraintsRef}>
      {/* Vase */}
      <div className="absolute bottom-10 w-32 h-40 glass rounded-b-3xl rounded-t-lg border-b-4 border-neonPurple/50 z-10 box-border" />

      {/* Flowers */}
      <AnimatePresence>
        {bouquet.map((item) => (
          <motion.div
            key={item.instanceId}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.2}
            dragMomentum={false}
            initial={{ y: -300, opacity: 0, scale: 0.5, rotate: Math.random() * 60 - 30 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
            whileHover={{ scale: 1.1 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing' }}
            onDoubleClick={() => onRemove(item.instanceId)}
            className="absolute bottom-32 cursor-grab z-20 flex flex-col items-center justify-center p-4 group"
            style={{ 
              x: item.offsetX,
              left: `50%`,
              marginLeft: '-40px' 
            }}
          >
            {/* Pseudo-3D Flower representation using CSS */}
            <div className={`w-20 h-20 rounded-full blur-[4px] opacity-60 mix-blend-screen absolute
              ${item.color === 'pink' ? 'bg-neonPink' : 
                item.color === 'purple' ? 'bg-neonPurple' : 
                item.color === 'blue' ? 'bg-blue-500' : 'bg-yellow-500'}`} 
            />
            <div className={`w-16 h-16 rounded-full border border-white/50 backdrop-blur-xl flex items-center justify-center relative z-10
              ${item.color === 'pink' ? 'shadow-[0_0_20px_#ff00ff] bg-neonPink/20' : 
                item.color === 'purple' ? 'shadow-[0_0_20px_#b026ff] bg-neonPurple/20' : 
                item.color === 'blue' ? 'shadow-[0_0_20px_#3b82f6] bg-blue-500/20' : 'shadow-[0_0_20px_#eab308] bg-yellow-500/20'}`}
            >
               <Sparkles className="w-6 h-6 text-white opacity-80" />
            </
            div>
            
            {/* Stem */}
            <div className="w-1 h-32 bg-gradient-to-t from-green-900/50 via-green-500/50 to-transparent -mt-2 -z-10 backdrop-blur-sm" />

            {/* Tooltip */}
            <div className="absolute -top-12 bg-black/80 px-3 py-1.5 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl border border-white/10 text-white font-medium">
              Double-click to remove
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
