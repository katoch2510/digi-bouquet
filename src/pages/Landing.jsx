import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingElement from '../components/FloatingElement';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Landing() {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.div 
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      className="min-h-[150vh] relative w-full flex flex-col items-center overflow-hidden"
    >
      <div className="h-screen w-full flex flex-col items-center justify-center p-6 relative">
        <FloatingElement size="xl" color="purple" initialPosition={{ x: -250, y: -150 }} delay={0} />
        <FloatingElement size="lg" color="pink" initialPosition={{ x: 300, y: 100 }} delay={1} />
        <FloatingElement size="md" color="white" initialPosition={{ x: -150, y: 200 }} delay={2} />
        <FloatingElement size="sm" color="pink" initialPosition={{ x: 200, y: -200 }} delay={3} />

        <motion.div style={{ y: yText, opacity: opacityText }} className="z-10 flex flex-col items-center">
          <motion.div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-neonPink/30">
            <Sparkles className="w-4 h-4 text-neonPink animate-pulse" />
            <span className="text-xs sm:text-sm font-medium tracking-wider text-pink-200 uppercase text-center">The future of gifting</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-center tracking-tighter drop-shadow-2xl leading-tight">
            Send Emotions,<br/>
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-neonPink via-purple-400 to-neonPurple neon-text-pink">
              Not Just Flowers
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 mb-10 text-center max-w-2xl font-light px-4">
            Design breathtaking digital bouquets and orchestrate an unforgettable premium gifting experience.
          </p>

          <div className="flex flex-col w-full sm:w-auto sm:flex-row gap-4 sm:gap-6 z-20 px-8">
            <button onClick={() => navigate('/builder')} className="w-full sm:w-auto group relative px-8 py-4 rounded-full text-lg font-bold overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 bg-white text-black hover:shadow-[0_0_40px_rgba(255,0,255,0.8)]">
              <span className="flex items-center justify-center gap-2 relative z-10">Create Bouquet <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
              <div className="absolute inset-0 bg-gradient-to-r from-neonPink to-neonPurple opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full text-lg font-semibold border border-white/20 text-white/80 hover:text-white hover:border-white/50 glass hover:bg-white/10 transition-all duration-300 text-center">
              Explore Garden
            </button>
          </div>
        </motion.div>
      </div>
      <div className="min-h-[50vh] w-full flex items-center justify-center bg-gradient-to-b from-transparent to-[#090014] backdrop-blur-sm z-10 p-4 md:p-8">
        <div className="max-w-4xl text-center glass p-8 md:p-12 rounded-3xl border border-neonPurple/20 shadow-[0_0_50px_rgba(176,38,255,0.1)] mx-4">
           <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-white drop-shadow-lg">A New Era of Connection</h2>
           <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
             Experience the magic of procedural design, ambient atmospheres, and highly customizable interactive cards that bring your intentions to life in the digital realm.
           </p>
        </div>
      </div>
    </motion.div>
  );
}
