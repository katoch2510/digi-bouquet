import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const FLOWERS = [
  { id: 'red_rose', name: 'Red Rose', color: 'red', price: 15, image: '/flowers/red_rose.png' },
  { id: 'sunflower', name: 'Sunflower', color: 'yellow', price: 12, image: '/flowers/sunflower.png' },
  { id: 'pink_tulip', name: 'Pink Tulip', color: 'pink', price: 10, image: '/flowers/pink_tulip.png' },
  { id: 'white_lily', name: 'White Lily', color: 'white', price: 18, image: '/flowers/white_lily.png' },
  { id: 'blue_orchid', name: 'Blue Orchid', color: 'blue', price: 25, image: '/flowers/blue_orchid.png' },
];

export default function FlowerSelector({ onAdd }) {
  return (
    <div className="flex flex-col gap-4">
      {FLOWERS.map((flower, i) => (
        <motion.div
          key={flower.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass p-4 rounded-2xl flex items-center justify-between group hover:border-neonPink/50 cursor-pointer transition-colors"
          onClick={() => onAdd(flower)}
        >
          <div>
            <h4 className="font-bold text-lg text-pink-900 group-hover:text-neonPink transition-colors">{flower.name}</h4>
            <span className="text-sm text-pink-600">{flower.color} tone</span>
          </div>
          <button className="p-2 rounded-full bg-pink-100 hover:bg-neonPink/20 text-pink-700 group-hover:text-neonPink transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}
