import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Bouquet() {
  const [message, setMessage] = useState(
    "Wishing you all the best in the universe 💖"
  );
  const [theme, setTheme] = useState("romantic");
  const [selectedImage, setSelectedImage] = useState(null);

  // 🎨 Themes
  const themeStyles = {
    romantic: "bg-pink-100 text-pink-700",
    dark: "bg-black text-white",
    neon:
      "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white",
  };

  // 🌺 Flower list (from public/flowers)
  const flowers = ["red_rose", "sunflower", "pink_tulip", "white_lily"];

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6 transition-all duration-500 ${themeStyles[theme]}`}
    >
      {/* 🌟 Title */}
      <h1 className="text-3xl font-bold mb-4">💐 Digi Bouquet</h1>

      {/* 🎛️ Theme Selector */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setTheme("romantic")}
          className="px-3 py-1 bg-pink-400 rounded"
        >
          Romantic
        </button>
        <button
          onClick={() => setTheme("dark")}
          className="px-3 py-1 bg-gray-800 text-white rounded"
        >
          Dark
        </button>
        <button
          onClick={() => setTheme("neon")}
          className="px-3 py-1 bg-purple-500 text-white rounded"
        >
          Neon
        </button>
      </div>

      {/* ✍️ Message Input */}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full max-w-md p-3 rounded-lg text-black mb-4"
        placeholder="Write your message..."
      />

      {/* 🖼️ Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            setSelectedImage(URL.createObjectURL(file));
          }
        }}
        className="mb-4"
      />

      {/* 🌺 Flower Selection */}
      <div className="flex gap-4 mb-6 flex-wrap justify-center">
        {flowers.map((flower) => (
          <img
            key={flower}
            src={`/flowers/${flower}.png`}
            alt={flower}
            className="w-20 cursor-pointer hover:scale-110 transition"
            onClick={() => setSelectedImage(`/flowers/${flower}.png`)}
          />
        ))}
      </div>

      {/* 💐 Bouquet Preview */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white p-6 rounded-2xl shadow-xl text-center max-w-sm"
      >
        {selectedImage && (
          <img
            src={selectedImage}
            alt="bouquet"
            className="w-40 h-40 object-cover mx-auto rounded-xl mb-4"
          />
        )}

        <p className="text-lg font-semibold text-gray-700">{message}</p>
      </motion.div>
    </div>
  );
}