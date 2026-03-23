import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingElement({ delay = 0, size = "md", color = "pink", initialPosition = { x: 0, y: 0 } }) {
  const sizeMap = {
    sm: "w-12 h-12",
    md: "w-24 h-24",
    lg: "w-40 h-40",
    xl: "w-64 h-64"
  };

  const bgMap = {
    pink: "bg-neonPink/20 border-neonPink/50 shadow-[0_0_30px_rgba(255,51,133,0.4)]",
    purple: "bg-neonPurple/20 border-neonPurple/50 shadow-[0_0_30px_rgba(255,179,217,0.4)]",
    white: "bg-white/40 border-pink-200/50 shadow-[0_0_20px_rgba(255,105,180,0.2)]"
  };

  return (
    <motion.div
      className={`absolute ${sizeMap[size]} rounded-full border backdrop-blur-md ${bgMap[color]}`}
      initial={{ ...initialPosition, opacity: 0, scale: 0 }}
      animate={{
        y: [initialPosition.y, initialPosition.y - 30, initialPosition.y],
        x: [initialPosition.x, initialPosition.x + 15, initialPosition.x],
        opacity: [0.6, 0.9, 0.6],
        scale: [1, 1.05, 1],
        rotate: [0, 90, 180, 270, 360]
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }}
    />
  );
}
