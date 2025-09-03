'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function GlassmorphismButton() {
  const [isClicked, setIsClicked] = useState(false)

  return (
    <div className="relative p-8">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 opacity-75 blur-3xl" />
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsClicked(!isClicked)}
        className="relative px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white font-semibold shadow-xl hover:bg-white/20 transition-all duration-300"
      >
        <span className="relative z-10">
          {isClicked ? '✨ Clicked!' : 'Click Me'}
        </span>
        
        {isClicked && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 rounded-2xl blur-xl"
          />
        )}
      </motion.button>
    </div>
  )
}